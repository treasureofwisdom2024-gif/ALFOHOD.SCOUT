import { defineField, defineType } from "sanity";
import { CogIcon } from "@sanity/icons";

export default defineType({
  name: "siteSettings",
  title: "إعدادات الموقع",
  type: "document",
  icon: CogIcon,
  fields: [
    defineField({ name: "title", type: "string", title: "اسم الموقع" }),
    defineField({
      name: "description",
      type: "text",
      title: "وصف الموقع للـ SEO",
    }),
    defineField({ name: "logo", type: "image", title: "الشعار (Logo)" }),
  ],
});
