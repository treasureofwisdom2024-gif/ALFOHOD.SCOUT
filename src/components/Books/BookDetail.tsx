'use client';
import React, { useState } from "react";
import { ShoppingCart, Eye, Star, ShieldCheck, Download } from "lucide-react";
import SecurePreview from "./SecurePreview";
import Reviews from "../Shared/Reviews";
const BookDetail = () => {
  const [showPreview, setShowPreview] = useState(false);
  return (
    <div className="min-h-screen bg-[#FDFDFD]" dir="rtl">
      <div className="max-w-7xl mx-auto p-6 md:p-12 lg:p-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          {/* غلاف الكتاب بلمسة احترافية */}
          <div className="relative group mx-auto lg:mx-0 max-w-[450px]">
            <div className="absolute inset-0 bg-blue/20 blur-[100px] rounded-full opacity-0 group-hover:opacity-100 transition-opacity"></div>
            <div className="relative aspect-[3/4] bg-white rounded-[45px] overflow-hidden shadow-[0_50px_100px_-20px_rgba(0,0,0,0.15)] border border-gray-50 transform transition-transform duration-700 group-hover:rotate-3 group-hover:scale-105">
               <img src="https://via.placeholder.com/600x800" alt="Book Cover" className="w-full h-full object-cover" />
               <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
            </div>
            {/* ملصق مميز */}
            <div className="absolute -bottom-6 -right-6 bg-blue text-white w-24 h-24 rounded-full flex flex-col items-center justify-center font-black rotate-12 shadow-xl border-4 border-white">
              <span className="text-xs">السعر</span>
              <span className="text-xl">49</span>
            </div>
          </div>
          {/* معلومات الكتاب */}
          <div className="text-right">
            <div className="inline-flex items-center gap-2 bg-blue/5 text-blue px-4 py-2 rounded-full text-xs font-black mb-6 uppercase tracking-widest">
              <Star size={14} fill="currentColor" /> الأكثر طلباً في 2026
            </div>
            <h1 className="text-5xl md:text-6xl font-black text-dark mb-6 leading-[1.1] tracking-tighter">أسرار الفهد في التجارة الرقمية 🐆</h1>
            <p className="text-xl text-gray-500 font-bold mb-10 leading-relaxed max-w-xl">تعلم كيف تبني متجرك وتبيع منتجاتك الرقمية باحترافية تامة وتصل إلى أول 10,000 ريال مبيعات.</p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-10">
              <button className="bg-dark text-white py-6 rounded-[25px] font-black text-xl hover:bg-blue transition-all shadow-2xl shadow-blue/10 flex items-center justify-center gap-3 active:scale-95">
                <ShoppingCart size={24} /> اشترِ الآن
              </button>
              <button 
                onClick={() => setShowPreview(true)}
                className="bg-white border-2 border-gray-100 text-gray-500 py-6 rounded-[25px] font-black text-xl hover:border-blue hover:text-blue transition-all flex items-center justify-center gap-3"
              >
                <Eye size={24} /> معاينة مجانية آمنة
              </button>
            </div>
            <div className="flex items-center gap-6 text-gray-400 font-bold text-sm">
               <span className="flex items-center gap-2"><ShieldCheck className="text-blue" size={20}/> دفع مشفر</span>
               <span className="flex items-center gap-2"><Download className="text-blue" size={20}/> تحميل فوري</span>
            </div>
          </div>
        </div>
        {/* دمج المراجعات هنا أوتوماتيكياً */}
        <Reviews />
      </div>
      {showPreview && <SecurePreview onClose={() => setShowPreview(false)} />}
    </div>
  );
};
export default BookDetail;
