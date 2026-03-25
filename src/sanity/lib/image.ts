import { createImageUrlBuilder } from "next-sanity";
import { dataset, projectId } from "../env";
// استخدام التصدير المسمى لتجنب التحذيرات
const builder = createImageUrlBuilder({ projectId, dataset });
export const urlForImage = (source: any) => {
  if (!source?.asset?._ref) {
    return null;
  }
  return builder.image(source).auto("format").fit("max");
};
