import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";
import { ogImageSize, ogImageContentType } from "@/lib/og";

export const alt = "Ladies, you're invited to a Bible study brunch: The Gift. Tap to RSVP.";
export const size = ogImageSize;
export const contentType = ogImageContentType;

// The picture that shows when the link is texted. No date or place, only the invitation.
export default async function Image() {
  const art = `data:image/jpeg;base64,${(await readFile(path.join(process.cwd(), "public/thegift/gift-art.jpg"))).toString("base64")}`;
  return new ImageResponse(
    (
      <div style={{ height: "100%", width: "100%", display: "flex", backgroundColor: "#fbf3e8" }}>
        <img src={art} width={420} height={630} alt="" style={{ objectFit: "cover" }} />
        <div style={{ display: "flex", flexDirection: "column", flex: 1, alignItems: "center", justifyContent: "center", color: "#6e0f14" }}>
          <div style={{ display: "flex", fontSize: 36, fontWeight: 700 }}>Ladies, you&apos;re invited to a</div>
          <div style={{ display: "flex", marginTop: 14, fontSize: 68, fontWeight: 700, letterSpacing: "0.04em" }}>BIBLE STUDY BRUNCH</div>
          <div style={{ display: "flex", marginTop: 18, fontSize: 132, fontWeight: 700, color: "#9a6c20" }}>The Gift</div>
          <div style={{ display: "flex", marginTop: 34, padding: "18px 44px", borderRadius: 999, backgroundColor: "#6e0f14", color: "#fbf3e8", fontSize: 34, fontWeight: 700 }}>TAP TO RSVP</div>
        </div>
      </div>
    ),
    size
  );
}
