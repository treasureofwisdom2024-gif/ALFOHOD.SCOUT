'use client';
import React from "react";
import { motion } from "framer-motion";
import { Calendar, Clock, ArrowLeft, BookOpen } from "lucide-react";
const articles = [
  {
    id: 1,
    title: "كيف تبدأ مشروعك الرقمي في 2026 بميزانية صفر؟",
    excerpt: "تعرف على الأدوات والمنصات التي تتيح لك الانطلاق في عالم التجارة الإلكترونية دون رأس مال كبير...",
    date: "25 مارس 2026",
    readTime: "5 دقائق",
    tag: "ريادة أعمال",
    img: "https://via.placeholder.com/600x400"
  },
  {
    id: 2,
    title: "أسرار التسعير النفسي لزيادة مبيعات الكتب الإلكترونية",
    excerpt: "لماذا يشتري الناس المنتج بسعر 99 ريال بدلاً من 100؟ اكتشف قوة الأرقام في إقناع العميل...",
    date: "20 مارس 2026",
    readTime: "7 دقائق",
    tag: "تسويق",
    img: "https://via.placeholder.com/600x400"
  },
  {
    id: 3,
    title: "لماذا الحماية الرقمية هي أهم استثمار لمحتواك؟",
    excerpt: "في عصر القرصنة، تعلم كيف تحمي جهدك الفكري وتضمن وصوله لعملائك الحقيقيين فقط...",
    date: "15 مارس 2026",
    readTime: "4 دقائق",
    tag: "تقنية",
    img: "https://via.placeholder.com/600x400"
  }
];
const Blog = () => {
  return (
    <div className="max-w-7xl mx-auto py-32 px-8" dir="rtl">
      <div className="flex justify-between items-end mb-16">
        <div className="text-right">
          <h2 className="text-5xl font-black text-dark mb-4 italic tracking-tighter">رؤية الفهد ✍️</h2>
          <p className="text-gray-400 font-bold text-lg">مقالات حصرية لتطوير مهاراتك في العالم الرقمي</p>
        </div>
        <button className="hidden md:flex items-center gap-2 text-blue font-black hover:gap-4 transition-all border-b-2 border-blue pb-1">
          مشاهدة كافة المقالات <ArrowLeft size={20} />
        </button>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
        {articles.map((post, index) => (
          <motion.div 
            key={post.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="group cursor-pointer"
          >
            <div className="relative overflow-hidden rounded-[35px] mb-6 shadow-xl shadow-blue/5 border border-gray-50">
              <img 
                src={post.img} 
                className="w-full h-72 object-cover transition-transform duration-700 group-hover:scale-110" 
                alt={post.title} 
              />
              <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-md px-4 py-2 rounded-2xl text-[10px] font-black text-blue shadow-sm uppercase tracking-widest">
                {post.tag}
              </div>
            </div>
            <div className="space-y-4 px-2">
              <div className="flex items-center gap-4 text-gray-400 font-bold text-[10px] uppercase">
                <span className="flex items-center gap-1"><Calendar size={12}/> {post.date}</span>
                <span className="flex items-center gap-1"><Clock size={12}/> {post.readTime}</span>
              </div>
              <h3 className="text-2xl font-black text-dark leading-snug group-hover:text-blue transition-colors">
                {post.title}
              </h3>
              <p className="text-gray-400 font-bold text-sm leading-relaxed">
                {post.excerpt}
              </p>
              <div className="pt-4">
                 <button className="flex items-center gap-2 text-dark font-black text-xs group-hover:gap-4 transition-all">
                    اقرأ المقال <ArrowLeft size={14} className="text-blue" />
                 </button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};
export default Blog;
