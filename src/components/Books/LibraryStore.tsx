'use client';
import React from "react";
import { motion } from "framer-motion";
import { Eye, ShoppingCart, Star } from "lucide-react";
const LibraryStore = () => {
  const books = [
    { id: 1, title: "أسرار الفهد الرقمي", price: 49, img: "https://via.placeholder.com/300x400" },
    { id: 2, title: "ذكاء البيع الحر", price: 75, img: "https://via.placeholder.com/300x400" },
    { id: 3, title: "إمبراطورية المحتوى", price: 35, img: "https://via.placeholder.com/300x400" },
    { id: 4, title: "قوة التركيز المطلق", price: 60, img: "https://via.placeholder.com/300x400" },
  ];
  return (
    <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 p-6">
      {books.map((book, index) => (
        <motion.div 
          key={book.id}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: index * 0.1 }}
          className="group"
        >
          <div className="relative aspect-[3/4] rounded-[35px] overflow-hidden shadow-lg border border-gray-100 mb-4 transition-all group-hover:-translate-y-2">
            <img src={book.img} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
            <div className="absolute inset-0 bg-dark/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
               <button className="bg-white text-dark px-6 py-3 rounded-2xl font-black flex items-center gap-2 hover:bg-blue hover:text-white transition-all">
                  <Eye size={18} /> معاينة
               </button>
            </div>
          </div>
          <h3 className="text-lg font-black text-dark truncate px-2">{book.title}</h3>
          <p className="text-blue font-black px-2 mt-1">{book.price} ر.س</p>
        </motion.div>
      ))}
    </div>
  );
};
export default LibraryStore;
