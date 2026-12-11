// Storage for the birthday photo album (/birthday). Photos live in Netlify Blobs, never in the repository:
// the code is public on GitHub and these are family pictures.
//
//   index/{id}.{name}   one empty entry per photo, so listing the album is a single call
//   full/{id}           the keepsake size JPEG
//   thumb/{id}          the small JPEG for the gallery
//   owner/{id}          the token that lets the person who added a photo take it down
//   host                the token that lets the host take down any photo
//
// id = {uploaded at}-{width}x{height}-{random}

import { randomBytes, timingSafeEqual } from "node:crypto";

export const MAX_PHOTOS = 600;
export const MAX_FULL_BYTES = 3_900_000;
export const MAX_THUMB_BYTES = 500_000;
export const MAX_NAME = 24;

export type Photo = { id: string; w: number; h: number; name: string };

type Store = {
  list(prefix: string): Promise<string[]>;
  get(key: string): Promise<ArrayBuffer | null>;
  set(key: string, value: ArrayBuffer | string): Promise<void>;
  setIfNew(key: string, value: string): Promise<void>;
  del(key: string): Promise<void>;
};

// Local development has no Netlify storage, so photos are held in memory until the dev server restarts.
const memory = globalThis as typeof globalThis & { __birthdayPhotos?: Map<string, ArrayBuffer> };

function memoryStore(): Store {
  const map = (memory.__birthdayPhotos ??= new Map());
  const bytes = (v: ArrayBuffer | string) => (typeof v === "string" ? (new TextEncoder().encode(v).buffer as ArrayBuffer) : v);
  return {
    async list(prefix) {
      return [...map.keys()].filter((k) => k.startsWith(prefix));
    },
    async get(key) {
      return map.get(key) ?? null;
    },
    async set(key, value) {
      map.set(key, bytes(value));
    },
    async setIfNew(key, value) {
      if (!map.has(key)) map.set(key, bytes(value));
    },
    async del(key) {
      map.delete(key);
    },
  };
}

export async function photoStore(live: boolean): Promise<Store> {
  try {
    const { getStore } = await import("@netlify/blobs");
    const store = getStore({ name: live ? "birthday-photos" : "birthday-photos-test", consistency: "strong" });
    return {
      async list(prefix) {
        const { blobs } = await store.list({ prefix });
        return blobs.map((b) => b.key);
      },
      async get(key) {
        // On the live site, asking for a key that is not there stalls for about 30 seconds (the library
        // retries the refusal), so check that it exists first.
        const { blobs } = await store.list({ prefix: key });
        return blobs.some((b) => b.key === key) ? store.get(key, { type: "arrayBuffer" }) : null;
      },
      async set(key, value) {
        await store.set(key, value);
      },
      async setIfNew(key, value) {
        await store.set(key, value, { onlyIfNew: true });
      },
      async del(key) {
        await store.delete(key);
      },
    };
  } catch (error) {
    // On the real site a missing store must be an error, not a silent in-memory album that forgets photos.
    if (process.env.NODE_ENV === "production") throw error;
    return memoryStore();
  }
}

export const ID_PATTERN = /^\d{13}-\d{2,5}x\d{2,5}-[a-f0-9]{12}$/;

export function newId(w: number, h: number, now = Date.now()) {
  return `${now}-${w}x${h}-${randomBytes(6).toString("hex")}`;
}

export function newToken() {
  return randomBytes(24).toString("hex");
}

export function cleanName(raw: unknown) {
  return String(raw ?? "")
    .replace(/[^\p{L}\p{N} '&.-]/gu, "")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, MAX_NAME);
}

export const indexKey = (id: string, name: string) => `index/${id}.${Buffer.from(name, "utf8").toString("base64url")}`;

// Newest first.
export async function listPhotos(store: Store): Promise<Photo[]> {
  const keys = await store.list("index/");
  const photos: Photo[] = [];
  for (const key of keys) {
    const [id, name = ""] = key.slice("index/".length).split(".");
    if (!ID_PATTERN.test(id)) continue;
    const [w, h] = id.split("-")[1].split("x").map(Number);
    photos.push({ id, w, h, name: Buffer.from(name, "base64url").toString("utf8") });
  }
  return photos.sort((a, b) => (a.id < b.id ? 1 : -1));
}

const text = (buf: ArrayBuffer | null) => (buf ? new TextDecoder().decode(buf) : "");

export function sameToken(a: string, b: string) {
  const x = Buffer.from(a);
  const y = Buffer.from(b);
  return x.length > 0 && x.length === y.length && timingSafeEqual(x, y);
}

export async function hostToken(store: Store) {
  await store.setIfNew("host", newToken());
  return text(await store.get("host"));
}

export async function isHost(store: Store, token: string) {
  return Boolean(token) && sameToken(token, text(await store.get("host")));
}

export async function mayRemove(store: Store, id: string, token: string) {
  if (!token) return false;
  if (await isHost(store, token)) return true;
  return sameToken(token, text(await store.get(`owner/${id}`)));
}

export async function removePhoto(store: Store, id: string) {
  const entries = await store.list(`index/${id}.`);
  await Promise.all([...entries, `full/${id}`, `thumb/${id}`, `owner/${id}`].map((key) => store.del(key)));
}
