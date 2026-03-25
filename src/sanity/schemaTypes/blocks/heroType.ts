import { defineField, defineType } from "sanity";
import { StarIcon } from "@sanity/icons";

export const heroType = defineType({
  name: "hero",
  title: "قسم الترحيب (Hero)",
  type: "object",
  icon: StarIcon,
  fields: [
    defineField({ name: "heading", type: "string", title: "العنوان الرئيسي" }),
    defineField({ name: "tagline", type: "string", title: "عنوان فرعي" }),
    defineField({
      name: "image",
      type: "image",
      title: "الصورة الخلفية",
      options: { hotspot: true },
    }),
  ],
});
