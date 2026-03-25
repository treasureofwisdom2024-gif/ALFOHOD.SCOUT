import { defineType, defineField } from "sanity";

export const localeString = defineType({
  name: "localeString",
  title: "Localized String",
  type: "object",
  fieldsets: [
    { name: "translations", title: "Translations", options: { columns: 2 } },
  ],
  fields: [
    defineField({
      name: "en",
      title: "English",
      type: "string",
      fieldset: "translations",
    }),
    defineField({
      name: "ar",
      title: "Arabic",
      type: "string",
      fieldset: "translations",
    }),
  ],
});

export const localeText = defineType({
  name: "localeText",
  title: "Localized Text",
  type: "object",
  fieldsets: [
    { name: "translations", title: "Translations", options: { columns: 2 } },
  ],
  fields: [
    defineField({
      name: "en",
      title: "English",
      type: "text",
      fieldset: "translations",
    }),
    defineField({
      name: "ar",
      title: "Arabic",
      type: "text",
      fieldset: "translations",
    }),
  ],
});
