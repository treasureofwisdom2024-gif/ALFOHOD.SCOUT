import { HomeIcon } from "@sanity/icons";
import { defineField, defineType } from "sanity";
export default defineType({
  name: "home",
  title: "Home",
  type: "document",
  icon: HomeIcon,
  fields: [
    defineField({
      name: "title",
      description: "The title of your website home page.",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "overview",
      description: "A brief introduction or hero text.",
      type: "array",
      of: [{ type: "block" }],
    }),
    defineField({
      name: "showcaseProjects",
      title: "Showcase Projects",
      description: "Select projects to feature on the home page.",
      type: "array",
      of: [
        {
          type: "reference",
          to: [{ type: "project" }],
        },
      ],
    }),
  ],
});
