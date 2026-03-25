'use client';
import React from "react";
import { Plus, Book, User, DollarSign, FileText, Upload, Save } from "lucide-react";
const AddBook = () => {
  return (
    <div className="bg-white rounded-[35px] p-8 border border-gray-100 shadow-sm max-w-4xl mx-auto" dir="rtl">
      <h2 className="text-2xl font-black text-dark mb-8 flex items-center gap-3">
        <Book className="text-blue" /> إضافة كتاب جديد للمكتبة
      </h2>
      <form className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="text-xs font-black text-gray-400 pr-2 italic">عنوان الكتاب</label>
            <input type="text" className="w-full bg-gray-50 border-2 border-transparent rounded-2xl py-4 px-6 outline-none focus:border-blue transition-all font-bold" placeholder="مثلاً: قوة التركيز" />
          </div>
          <div className="space-y-2">
            <label className="text-xs font-black text-gray-400 pr-2 italic">اسم المؤلف</label>
            <input type="text" className="w-full bg-gray-50 border-2 border-transparent rounded-2xl py-4 px-6 outline-none focus:border-blue transition-all font-bold" placeholder="اسم الكاتب" />
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="text-xs font-black text-gray-400 pr-2 italic">السعر (ر.س)</label>
            <div className="relative">
              <input type="number" className="w-full bg-blue/5 border-2 border-transparent rounded-2xl py-4 pr-12 outline-none focus:border-blue transition-all font-black text-blue" placeholder="0.00" />
              <DollarSign className="absolute right-4 top-1/2 -translate-y-1/2 text-blue" size={20} />
            </div>
          </div>
          <div className="space-y-2">
            <label className="text-xs font-black text-gray-400 pr-2 italic">ملف الكتاب (PDF)</label>
            <div className="relative group cursor-pointer">
              <div className="w-full bg-gray-50 border-2 border-dashed border-gray-200 rounded-2xl py-4 px-6 flex items-center gap-3 text-gray-400 group-hover:border-blue group-hover:text-blue transition-all">
                <Upload size={20} />
                <span className="font-bold text-sm">ارفع ملف الكتاب هنا</span>
              </div>
              <input type="file" className="absolute inset-0 opacity-0 cursor-pointer" accept=".pdf" />
            </div>
          </div>
        </div>
        <button type="submit" className="w-full bg-dark text-white py-5 rounded-3xl font-black text-xl hover:bg-blue transition-all shadow-xl flex items-center justify-center gap-3">
          <Save size={24} /> نشر الكتاب في المكتبة 🐆
        </button>
      </form>
    </div>
  );
};
export default AddBook;
