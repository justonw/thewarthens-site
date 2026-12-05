import { ImageResponse } from "next/og";
import { ogImageSize, ogImageContentType } from "@/lib/og";
import { renderPhotoOg } from "@/lib/og-photo";

export const alt = "Careers: pick your goal and see free paths and training programs | The Warthens";
export const size = ogImageSize;
export const contentType = ogImageContentType;

export default async function Image() {
  return new ImageResponse(
    await renderPhotoOg({
      eyebrow: "Careers",
      title: "What Do You Want Next?",
      subtitle: "Pick your goal. See the free path first, then the programs we partner with.",
      photos: [{ file: "juston" }, { file: "atiya" }],
      accent: "blue",
    }),
    size
  );
}
