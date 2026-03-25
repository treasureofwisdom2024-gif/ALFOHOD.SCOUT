import UserLibrary from "@/components/Dashboard/UserLibrary";
import { client } from "@/lib/sanity";
// دالة لجلب كتب العميل المسجل فقط (بناءً على بريده)
async function getPurchasedBooks(userEmail: string) {
  const query = `*[_type == "order" && email == "${userEmail}"]{
    "books": items[]->{
      _id,
      title,
      "img": image.asset->url,
      "fileUrl": file.asset->url
    }
  }`;
  return await client.fetch(query);
}
export default async function MyLibraryPage() {
  // هنا مستقبلاً هنضيف التأكد من الجلسة (Session)
  // حالياً بنفترض إن العميل دخل ببريده
  return <UserLibrary />;
}
