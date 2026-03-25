'use client';
import React from "react";
import Link from "next/link";
import { CheckCircle2, Package, ArrowLeft, HeartHandshake, MessageSquareQuote } from "lucide-react";
const SuccessPage = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4 py-20" dir="rtl">
      <div className="max-w-[650px] w-full bg-white rounded-[40px] p-8 md:p-12 shadow-2xl shadow-blue/10 border border-gray-100 text-center relative overflow-hidden">
        {/* أيقونة النجاح */}
        <div className="flex justify-center mb-8 relative">
          <div className="w-24 h-24 bg-green/10 rounded-full flex items-center justify-center text-green animate-bounce">
            <CheckCircle2 size={60} strokeWidth={1.5} />
          </div>
          <div className="absolute -top-2 -right-2 bg-blue text-white p-2 rounded-full shadow-lg">
            <Package size={20} />
          </div>
        </div>
        <h1 className="text-3xl md:text-4xl font-black text-dark mb-4 tracking-tight">
          تم استلام طلبك بنجاح! 🎉
        </h1>
        <p className="text-gray-500 font-bold text-lg mb-8">
          شكراً لثقتك في <span className="text-blue">الفهد</span>. 🐆 <br />
          طلبك الآن في أيدٍ أمينة وجارٍ تجهيزه.
        </p>
        {/* --- العبارة الذهبية (ميثاق الثقة) --- */}
        <div className="relative py-8 px-6 my-10 bg-blue/5 rounded-[30px] border-2 border-dashed border-blue/20 group hover:bg-blue/10 transition-all duration-500">
          <div className="absolute -top-4 right-1/2 translate-x-1/2 bg-blue text-white px-4 py-1 rounded-full text-[10px] font-black tracking-[2px] uppercase">
            ميثاق الفهد
          </div>
          <div className="flex flex-col items-center gap-3">
             <MessageSquareQuote size={30} className="text-blue/40" />
             <p className="text-xl md:text-2xl font-black text-dark leading-snug">
               "إن <span className="text-blue">أرضيناك</span> فتحدث عنا.. <br className="md:hidden" /> وإن لم نرضك فتحدث <span className="text-blue underline decoration-2 underline-offset-4">إلينا</span>"
             </p>
             <div className="flex items-center gap-2 text-gray-400 text-xs font-bold mt-2">
               <HeartHandshake size={14} />
               <span>رضاكم هو محركنا الأساسي</span>
             </div>
          </div>
        </div>
        {/* ---------------------------------- */}
        {/* الأزرار */}
        <div className="flex flex-col sm:flex-row gap-4">
          <Link 
            href="/shop" 
            className="flex-1 bg-dark text-white py-4 rounded-2xl font-black flex items-center justify-center gap-2 hover:bg-blue transition-all active:scale-95 shadow-lg shadow-dark/10"
          >
            <ArrowLeft size={18} />
            العودة للمتجر
          </Link>
          <button 
            onClick={() => window.print()}
            className="flex-1 border-2 border-gray-100 text-gray-500 py-4 rounded-2xl font-black flex items-center justify-center gap-2 hover:bg-gray-50 transition-all active:scale-95"
          >
            طباعة تفاصيل الطلب
          </button>
        </div>
      </div>
    </div>
  );
};
export default SuccessPage;
