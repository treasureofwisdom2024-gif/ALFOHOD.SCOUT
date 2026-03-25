import "server-only";
// قمنا بتغيير الاسم هنا ليطابق ما وضعته أنت في ملف .env.local
export const token = process.env.SANITY_API_TOKEN;
if (!token) {
  throw new Error("Missing SANITY_API_TOKEN in .env.local");
}
