'use client';
import React, { useState } from "react";
import { Star, Camera, ThumbsUp, CheckCircle } from "lucide-react";
const Reviews = () => {
  const reviews = [
    { 
      id: 1, 
      name: "سعد القحطاني", 
      rating: 5, 
      comment: "الكتاب وصلني نسخة رقمية فوراً، والتنسيق ممتاز جداً على الآيباد.", 
      date: "منذ يومين",
      userImg: "https://via.placeholder.com/150x200" // مثال لصورة رفعها العميل للكتاب
    },
    { 
      id: 2, 
      name: "نورة فيصل", 
      rating: 5, 
      comment: "أفضل استثمار سويته هالسنة، شكراً لمتجر الفهد على المصداقية.", 
      date: "منذ ٥ أيام",
      userImg: null 
    }
  ];
  return (
    <div className="max-w-6xl mx-auto mt-24 p-8 md:p-16 bg-white rounded-[50px] border border-gray-100 shadow-sm" dir="rtl">
      <div className="flex flex-col md:flex-row justify-between items-center mb-16 gap-8 text-center md:text-right">
        <div>
          <h3 className="text-4xl font-black text-dark mb-4 tracking-tighter italic">ثقة عملاء الفهد 🐆</h3>
          <div className="flex items-center justify-center md:justify-start gap-4">
            <span className="text-6xl font-black text-blue">4.9</span>
            <div className="text-right">
              <div className="flex text-orange-400 mb-1">
                {[...Array(5)].map((_, i) => <Star key={i} size={20} fill="currentColor" />)}
              </div>
              <p className="text-gray-400 font-bold text-sm flex items-center gap-1">
                <CheckCircle size={14} className="text-green-500" /> مراجعات موثقة
              </p>
            </div>
          </div>
        </div>
        <button className="group bg-dark text-white px-10 py-6 rounded-3xl font-black text-lg hover:bg-blue transition-all shadow-2xl shadow-blue/20 flex items-center gap-3">
          <Camera size={24} className="group-hover:rotate-12 transition-transform" />
          قيم تجربتك وارفع صورة
        </button>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        {reviews.map((rev) => (
          <div key={rev.id} className="p-8 bg-gray-50/50 rounded-[40px] border border-transparent hover:border-blue/10 transition-all flex flex-col h-full">
            <div className="flex justify-between items-start mb-6">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center text-blue shadow-sm font-black text-xl border border-gray-100">
                  {rev.name[0]}
                </div>
                <div>
                  <h4 className="font-black text-dark">{rev.name}</h4>
                  <p className="text-[10px] text-gray-400 font-black uppercase tracking-widest">{rev.date}</p>
                </div>
              </div>
              <div className="flex text-orange-400">
                {[...Array(rev.rating)].map((_, i) => <Star key={i} size={14} fill="currentColor" />)}
              </div>
            </div>
            <p className="text-gray-600 font-bold leading-relaxed mb-6 flex-1">"{rev.comment}"</p>
            {rev.userImg && (
              <div className="mb-6 rounded-3xl overflow-hidden border-4 border-white shadow-lg rotate-2 hover:rotate-0 transition-transform cursor-pointer aspect-video md:aspect-square w-full">
                <img src={rev.userImg} className="w-full h-full object-cover" alt="Customer Review" />
              </div>
            )}
            <div className="mt-auto pt-6 border-t border-gray-100 flex justify-between items-center text-xs font-black text-gray-400">
               <span className="bg-green-100 text-green-600 px-3 py-1 rounded-full text-[9px]">مشتري مؤكد ✅</span>
               <button className="flex items-center gap-2 hover:text-blue"><ThumbsUp size={14} /> مفيد (5)</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
export default Reviews;
