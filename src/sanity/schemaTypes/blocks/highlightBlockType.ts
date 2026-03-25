import { defineType, defineField } from "sanity";

export const highlightBlockType = defineType({
  name: "highlightBlock",
  title: "مربع تمييز",
  type: "object",
  fields: [
    defineField({
      name: "content",
      type: "text",
      title: "المحتوى المنشور",
    }),
    defineField({
      name: "status",
      type: "string",
      title: "اللون",
      options: {
        list: [
          { title: "تنبيه (أصفر)", value: "warning" },
          { title: "معلومة (أزرق)", value: "info" },
          { title: "هام (أحمر)", value: "danger" },
        ],
      },
    }),
  ],
});
