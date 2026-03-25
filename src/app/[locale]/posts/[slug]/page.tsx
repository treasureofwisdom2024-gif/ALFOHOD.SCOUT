import { client } from "@/sanity/lib/client";
import Image from "next/image";
import { PortableText } from "@portabletext/react";
import Link from "next/link";

// جلب بيانات الخبر بناءً على الـ Slug
async function getPostData(slug: string) {
  const query = `*[_type == "post" && slug.current == $slug][0]{
    title,
    "mainImage": mainImage.asset->url,
    body,
    publishedAt,
    "authorName": author->name
  }`;
  return await client.fetch(query, { slug });
}

export default async function PostPage({
  params,
}: {
  params: Promise<{ slug: string; locale: string }>;
}) {
  const { slug, locale } = await params;
  const post = await getPostData(slug);

  if (!post) {
    return (
      <div className="min-h-screen bg-[#002d26] text-white flex flex-col items-center justify-center">
        <h1 className="text-2xl mb-4">
          عذراً، هذا الخبر غير موجود في العرين 🐾
        </h1>
        <Link href={`/${locale}`} className="text-[#ffca28] underline">
          العودة للرئيسية
        </Link>
      </div>
    );
  }

  return (
    <article className="min-h-screen bg-[#002d26] text-white pb-20">
      {/* هيدر الخبر بصورة كبيرة */}
      <div className="relative h-[60vh] w-full">
        {post.mainImage && (
          <Image
            src={post.mainImage}
            alt={post.title}
            fill
            className="object-cover opacity-40 shadow-inner"
            priority
          />
        )}
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-t from-[#002d26] via-transparent to-transparent">
          <h1 className="text-4xl md:text-7xl font-black text-center px-6 drop-shadow-2xl text-[#ffca28] italic">
            {post.title}
          </h1>
          <div className="mt-6 flex gap-6 text-sm font-bold bg-black/30 px-6 py-2 rounded-full backdrop-blur-sm">
            <span className="text-gray-300">
              ✍️ {post.authorName || "قائد الفهود"}
            </span>
            <span className="text-[#ffca28]">
              📅 {new Date(post.publishedAt).toLocaleDateString("ar-EG")}
            </span>
          </div>
        </div>
      </div>

      {/* محتوى الخبر المكتوب */}
      <div className="max-w-4xl mx-auto px-6 mt-16 text-right">
        <div className="prose prose-invert prose-amber max-w-none leading-[2] text-lg md:text-xl font-medium space-y-6">
          <PortableText value={post.body} />
        </div>

        {/* زر العودة */}
        <div className="mt-20 border-t border-white/10 pt-10 text-center">
          <Link
            href={`/${locale}`}
            className="bg-[#ffca28] text-[#002d26] px-10 py-3 rounded-full font-black hover:bg-white transition-colors"
          >
            العودة لجميع الأخبار 🐾
          </Link>
        </div>
      </div>
    </article>
  );
}
