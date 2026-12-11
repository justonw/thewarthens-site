import { headers } from "next/headers";
import { ImageResponse } from "next/og";
import { photoStore } from "@/lib/birthday-photos";
import { isLiveHost } from "@/lib/coaching-recipients";
import { ogImageSize, ogImageContentType } from "@/lib/og";

export const alt = "Thank you, family! See, save, and add photos from Atiya's birthday.";
export const size = ogImageSize;
export const contentType = ogImageContentType;
export const dynamic = "force-dynamic";

// The cover photo comes from the private photo store, never from the public code. Words only if there is none.
async function coverPhoto() {
  try {
    const asked = await headers();
    const store = await photoStore(isLiveHost(asked.get("x-forwarded-host") ?? asked.get("host")));
    const id = await store.get("cover");
    const bytes = id ? await store.get(`thumb/${new TextDecoder().decode(id)}`) : null;
    return bytes ? `data:image/jpeg;base64,${Buffer.from(bytes).toString("base64")}` : null;
  } catch {
    return null;
  }
}

// The picture that shows when the link is texted.
export default async function Image() {
  const photo = await coverPhoto();
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#a21caf",
          backgroundImage: "linear-gradient(135deg, #7c3aed 0%, #c026d3 55%, #f43f5e 100%)",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", alignItems: photo ? "flex-start" : "center", width: photo ? 730 : 1100, paddingLeft: photo ? 56 : 0 }}>
          <div style={{ display: "flex", fontSize: 30, fontWeight: 700, letterSpacing: "0.2em", color: "#fde68a" }}>ATIYA&apos;S BIRTHDAY</div>
          <div style={{ display: "flex", marginTop: 16, fontSize: 96, lineHeight: 1.02, fontWeight: 700, color: "#ffffff" }}>Thank you, family!</div>
          <div style={{ display: "flex", marginTop: 24, fontSize: 42, fontWeight: 700, color: "#ffffff" }}>Keep the photos, and add yours.</div>
          <div style={{ display: "flex", marginTop: 38, padding: "18px 38px", borderRadius: 999, backgroundColor: "#ffffff", color: "#be123c", fontSize: 38, fontWeight: 800, whiteSpace: "nowrap" }}>
            TAP TO SEE THE PHOTOS
          </div>
        </div>
        {photo && (
          <div style={{ display: "flex", width: 470, height: 630, alignItems: "center", justifyContent: "center" }}>
            <div style={{ display: "flex", width: 390, height: 520, borderRadius: 36, overflow: "hidden", border: "9px solid #ffffff", transform: "rotate(3deg)" }}>
              <img src={photo} width={372} height={502} alt="" style={{ objectFit: "cover" }} />
            </div>
          </div>
        )}
      </div>
    ),
    size
  );
}
