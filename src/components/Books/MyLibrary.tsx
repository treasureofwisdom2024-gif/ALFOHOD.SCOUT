'use client';
import React from "react";
import { BookOpen, Download, Clock, Star } from "lucide-react";
const MyLibrary = () => {
  const myBooks = [
    { id: 1, title: "أسرار الفهد في التجارة", date: "2026/03/25", img: "https://via.placeholder.com/200x280" },
    { id: 2, title: "عصر الذكاء الرقمي", date: "2026/03/20", img: "https://via.placeholder.com/200x280" },
  ];
  return (
    <div className="min-h-screen bg-gray-50 p-6 md:p-12" dir="rtl">
      <div className="max-w-6xl mx-auto">
        <header className="mb-12">
          <h1 className="text-4xl font-black text-dark mb-2">مكتبتي الخاصة 📚</h1>
          <p className="text-gray-400 font-bold italic">كنوزك المعرفية في مكان واحد آمن</p>
        </header>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {myBooks.map((book) => (
            <div key={book.id} className="bg-white rounded-[40px] p-6 shadow-xl shadow-blue/5 border border-gray-100 flex flex-col items-center text-center group">
              <div className="relative w-40 h-56 mb-6 shadow-2xl transition-transform group-hover:scale-105 duration-500">
                <img src={book.img} className="rounded-2xl w-full h-full object-cover" />
                <div className="absolute inset-0 bg-blue/10 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity"></div>
              </div>
              <h3 className="text-xl font-black text-dark mb-2">{book.title}</h3>
              <p className="text-xs text-gray-400 font-bold mb-6 flex items-center gap-1">
                <Clock size={12} /> تاريخ الشراء: {book.date}
              </p>
              <div className="grid grid-cols-2 gap-3 w-full mt-auto">
                <button className="bg-blue text-white py-3 rounded-xl font-black text-sm flex items-center justify-center gap-2 hover:bg-dark transition-all">
                  <BookOpen size={16} /> اقرأ الآن
                </button>
                <button className="bg-gray-50 text-dark py-3 rounded-xl font-black text-sm flex items-center justify-center gap-2 hover:bg-gray-100 transition-all">
                  <Download size={16} /> تحميل
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
export default MyLibrary;
