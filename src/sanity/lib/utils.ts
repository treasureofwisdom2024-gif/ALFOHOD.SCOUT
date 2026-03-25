import { urlForImage } from "./image";
export function urlForOpenGraphImage(image: any) {
  if (!image) return null;
  return urlForImage(image)?.width(1200).height(630).fit("crop").url();
}
export function toPlainText(blocks: any[] = []) {
  return blocks
    .map((block) => {
      if (block._type !== "block" || !block.children) return "";
      return block.children.map((child: any) => child.text).join("");
    })
    .join("\n\n");
}
