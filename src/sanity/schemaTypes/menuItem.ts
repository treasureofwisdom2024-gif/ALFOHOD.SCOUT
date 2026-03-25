import { defineType, defineField } from "sanity";

export const menuItem = defineType({
  name: "menuItem",
  title: "Menu & Prices",
  type: "document",
  fields: [
    defineField({
      name: "name",
      title: "Item Name",
      type: "localeString",
    }),
    defineField({
      name: "price",
      title: "Price",
      type: "localeString",
    }),
    defineField({
      name: "category",
      title: "Category",
      type: "string",
      options: {
        list: [
          { title: "Training", value: "training" },
          { title: "Events", value: "events" },
          { title: "Equipment", value: "equipment" },
        ],
      },
    }),
    defineField({
      name: "image",
      title: "Image",
      type: "image",
      options: {
        hotspot: true,
      },
    }),
  ],
});
