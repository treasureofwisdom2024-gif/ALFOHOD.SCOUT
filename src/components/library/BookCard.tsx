import { urlFor } from "@/sanity/lib/image";
import Image from "next/image";
import Link from "next/link";
export default function BookCard({ book }: { book: any }) {
  return (
    <div className="group bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all border border-slate-100 p-4 flex flex-col items-center text-center">
      {/* غلاف الكتاب */}
      <div className="relative w-full aspect-[3/4] rounded-lg overflow-hidden mb-4 shadow-md group-hover:scale-105 transition-transform">
        {book.coverImage?.asset ? (
          <Image 
            src={urlFor(book.coverImage).width(400).url()} 
            alt={book.title || "Book Cover"} 
            fill 
            className="object-cover"
          />
        ) : (
          <div className="w-full h-full bg-slate-100 flex items-center justify-center text-slate-400">بدون غلاف</div>
        )}
      </div>
      {/* تفاصيل الكتاب */}
      <h3 className="font-black text-slate-900 text-lg mb-1">{book.title}</h3>
      <p className="text-blue-600 text-sm font-bold mb-3">{book.author?.name || "مؤلف مجهول"}</p>
      {book.slug?.current && (
        <Link 
          href={\/library/\\}
          className="mt-auto bg-slate-900 text-white px-6 py-2 rounded-full text-sm font-bold hover:bg-blue-600 transition-colors"
        >
          قراءة التفاصيل
        </Link>
      )}
    </div>
  );
}
