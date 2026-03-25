import { sanityFetch } from "@/sanity/lib/live";
import { POSTS_QUERY } from "@/sanity/lib/queries";
import PostCard from "@/components/blog/PostCard";
export default async function PostsPage() {
  // جلب أول 12 مقال
  const { data: posts } = await sanityFetch({
    query: POSTS_QUERY,
    params: { start: 0, end: 12 },
  });
  return (
    <main className="py-20 bg-slate-50 min-h-screen">
      <div className="container mx-auto px-6" dir="rtl">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-black text-slate-900 mb-4">
            أخبار ورحلات الفهود
          </h1>
          <p className="text-slate-600 text-lg">
            تابع أحدث مغامراتنا ونشاطاتنا الكشفية أولاً بأول
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {posts?.map((post: any) => (
            <PostCard key={post._id} post={post} />
          ))}
        </div>
        {(!posts || posts.length === 0) && (
          <p className="text-center text-slate-400 py-20">
            لا توجد مقالات منشورة حالياً
          </p>
        )}
      </div>
    </main>
  );
}
