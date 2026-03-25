import { defineType, defineField } from "sanity";

export const gallery = defineType({
  name: "gallery",
  title: "Scouts Gallery",
  type: "document",
  fields: [
    defineField({
      name: "title",
      title: "Image Title (Internal/Alt text)",
      type: "localeString",
    }),
    defineField({
      name: "image",
      title: "Gallery Image",
      type: "image",
      options: {
        hotspot: true,
      },
    }),
  ],
});
