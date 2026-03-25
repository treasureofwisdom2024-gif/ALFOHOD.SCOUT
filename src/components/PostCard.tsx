import Image from "next/image";
import Link from "next/link";

interface PostProps {
  post: {
    title: string;
    slug: string;
    mainImage: string;
    publishedAt?: string;
  };
}

export default function PostCard({ post }: PostProps) {
  return (
    <div className="group bg-[#003d33] rounded-2xl overflow-hidden shadow-2xl border border-white/10 hover:border-[#ffca28] transition-all duration-300">
      {/* صورة الخبر */}
      <div className="relative h-56 w-full overflow-hidden">
        {post.mainImage ? (
          <Image
            src={post.mainImage}
            alt={post.title}
            fill
            className="object-cover group-hover:scale-110 transition-transform duration-500"
          />
        ) : (
          <div className="w-full h-full bg-gray-800 flex items-center justify-center text-4xl">
            🐾
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-[#003d33] to-transparent opacity-60"></div>
      </div>

      {/* تفاصيل الخبر */}
      <div className="p-6 text-right">
        <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-[#ffca28] transition-colors">
          {post.title}
        </h3>

        <Link
          href={`/ar/posts/${post.slug}`}
          className="inline-block mt-4 text-[#ffca28] font-bold border-b-2 border-transparent hover:border-[#ffca28] transition-all"
        >
          اقرأ التفاصيل ←
        </Link>
      </div>
    </div>
  );
}
