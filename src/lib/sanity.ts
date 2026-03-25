import { createClient } from "next-sanity";
export const client = createClient({
  projectId: "your_project_id", // ده هتجيبه من حسابك في Sanity
  dataset: "production",
  apiVersion: "2026-03-25",
  useCdn: false, // false عشان البيانات تظهر فوراً أول ما تعدلها
});
// دالة لجلب الكتب من Sanity
export async function getBooks() {
  const query = `*[_type == "book"]{
    _id,
    title,
    price,
    "image": image.asset->url,
    category
  }`;
  const books = await client.fetch(query);
  return books;
}
