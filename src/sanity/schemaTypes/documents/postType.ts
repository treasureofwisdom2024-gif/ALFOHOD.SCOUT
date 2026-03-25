import { DocumentTextIcon } from "@sanity/icons";
import { defineField, defineType } from "sanity";

export const postType = defineType({
  name: "post",
  title: "الأخبار",
  type: "document",
  icon: DocumentTextIcon,
  fields: [
    defineField({
      name: "title",
      type: "string",
      title: "العنوان",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "slug",
      type: "slug",
      options: { source: "title" },
      title: "رابط الخبر",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "mainImage",
      type: "image",
      title: "الصورة الرئيسية",
      options: { hotspot: true },
    }),
    defineField({
      name: "body",
      type: "array",
      title: "المحتوى",
      of: [{ type: "block" }], // دي بدل blockContent عشان تشتغل فوراً
    }),
  ],
});
