'use client';
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, Trophy, Lightbulb, Rocket, ChevronLeft } from "lucide-react";
import Link from "next/link";
const categories = [
  { id: 'all', name: 'الكل', icon: <Sparkles size={16} /> },
  { id: 'marketing', name: 'تسويق رقمي', icon: <Rocket size={16} /> },
  { id: 'self-dev', name: 'تطوير ذات', icon: <Trophy size={16} /> },
  { id: 'tech', name: 'أدوات تقنية', icon: <Lightbulb size={16} /> },
];
const allProducts = [
  { id: 1, title: "أسرار الفهد الرقمي", price: 49, category: 'marketing', img: "https://via.placeholder.com/300x400" },
  { id: 2, title: "عقيلة النجاح", price: 29, category: 'self-dev', img: "https://via.placeholder.com/300x400" },
  { id: 3, title: "سكربتات الأتمتة", price: 99, category: 'tech', img: "https://via.placeholder.com/300x400" },
  { id: 4, title: "إعلانات سناب شات", price: 55, category: 'marketing', img: "https://via.placeholder.com/300x400" },
];
export default function StorePage() {
  const [activeTab, setActiveTab] = useState('all');
  const filteredProducts = activeTab === 'all' 
    ? allProducts 
    : allProducts.filter(p => p.category === activeTab);
  return (
    <div className="min-h-screen bg-white pt-32 pb-20 px-6" dir="rtl">
      <div className="max-w-7xl mx-auto">
        {/* عنوان المتجر */}
        <div className="mb-12">
          <h1 className="text-5xl font-black text-dark tracking-tighter mb-4">متجر الفهود <span className="text-blue">.</span></h1>
          <p className="text-gray-400 font-bold">اختر سلاحك الرقمي القادم للسيطرة على السوق.</p>
        </div>
        {/* أزرار التصنيفات */}
        <div className="flex gap-3 mb-12 overflow-x-auto pb-4 no-scrollbar">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveTab(cat.id)}
              className={`flex items-center gap-2 px-8 py-4 rounded-2xl font-black text-sm transition-all whitespace-nowrap ${
                activeTab === cat.id 
                ? "bg-dark text-white shadow-xl shadow-dark/20" 
                : "bg-gray-50 text-gray-400 hover:bg-gray-100"
              }`}
            >
              {cat.icon} {cat.name}
            </button>
          ))}
        </div>
        {/* شبكة المنتجات مع أنيميشن الفلترة */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <AnimatePresence mode='popLayout'>
            {filteredProducts.map((product) => (
              <motion.div
                key={product.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                className="group relative"
              >
                <Link href={`/book/${product.id}`}>
                  <div className="relative aspect-[3/4] rounded-[40px] overflow-hidden bg-gray-100 mb-4">
                    <img src={product.img} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                    <div className="absolute inset-0 bg-gradient-to-t from-dark/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-8">
                       <span className="text-white font-black flex items-center gap-2">عرض التفاصيل <ChevronLeft size={16} /></span>
                    </div>
                  </div>
                  <h3 className="font-black text-xl text-dark mb-1">{product.title}</h3>
                  <p className="text-blue font-black">{product.price} ر.س</p>
                </Link>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </div>
  );
}
