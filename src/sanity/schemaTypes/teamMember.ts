import { defineType, defineField } from "sanity";

export const teamMember = defineType({
  name: "teamMember",
  title: "Our Team",
  type: "document",
  fields: [
    defineField({
      name: "name",
      title: "Name",
      type: "localeString",
    }),
    defineField({
      name: "rank",
      title: "Rank",
      type: "localeString",
    }),
    defineField({
      name: "bio",
      title: "Bio",
      type: "localeText",
    }),
    defineField({
      name: "photo",
      title: "Photo",
      type: "image",
      options: {
        hotspot: true,
      },
    }),
  ],
});
