'use client';
import React, { useState } from "react";
import { Star, MessageSquare, User, Send } from "lucide-react";
const BookReviews = () => {
  const [reviews, setReviews] = useState([
    { id: 1, name: "عبدالله الشمري", rating: 5, comment: "كتاب مذهل! غيّر نظرتي تماماً للتجارة الرقمية. أنصح به بشدة.", date: "منذ يومين" },
    { id: 2, name: "هند علي", rating: 4, comment: "المحتوى غني جداً، المعاينة الآمنة أعجبتني كثيراً، تجربة شراء سلسة.", date: "منذ أسبوع" }
  ]);
  return (
    <div className="max-w-4xl mx-auto mt-20 p-6 md:p-12 bg-white rounded-[40px] border border-gray-100 shadow-sm" dir="rtl">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-6">
        <div>
          <h3 className="text-3xl font-black text-dark flex items-center gap-3">
            <MessageSquare className="text-blue" size={30} /> آراء القراء
          </h3>
          <div className="flex items-center gap-2 mt-2">
            <div className="flex text-orange-400">
              {[...Array(5)].map((_, i) => <Star key={i} size={16} fill="currentColor" />)}
            </div>
            <span className="font-bold text-gray-400 text-sm">4.9 من 5 (ناءً على 48 تقييم)</span>
          </div>
        </div>
        <button className="bg-blue/10 text-blue px-6 py-3 rounded-2xl font-black text-sm hover:bg-blue hover:text-white transition-all">
          اكتب مراجعتك الآن
        </button>
      </div>
      {/* قائمة المراجعات */}
      <div className="space-y-8">
        {reviews.map((rev) => (
          <div key={rev.id} className="p-6 bg-gray-50 rounded-3xl border border-transparent hover:border-blue/10 transition-all group">
            <div className="flex justify-between items-start mb-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-blue shadow-sm font-black border border-gray-100">
                  {rev.name[0]}
                </div>
                <div>
                  <h4 className="font-black text-dark text-sm">{rev.name}</h4>
                  <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">{rev.date}</p>
                </div>
              </div>
              <div className="flex text-orange-400">
                {[...Array(rev.rating)].map((_, i) => <Star key={i} size={12} fill="currentColor" />)}
              </div>
            </div>
            <p className="text-gray-600 font-bold leading-relaxed text-sm pr-2 border-r-2 border-blue/20">
              "{rev.comment}"
            </p>
          </div>
        ))}
      </div>
      {/* نموذج إضافة مراجعة (مبسط) */}
      <div className="mt-12 pt-10 border-t border-gray-50">
        <h4 className="font-black text-dark mb-6">شاركنا تجربتك 🐆</h4>
        <div className="relative">
          <textarea 
            placeholder="اكتب رأيك الصريح هنا..." 
            className="w-full bg-gray-50 border-2 border-transparent rounded-3xl py-6 px-8 outline-none focus:border-blue focus:bg-white transition-all font-bold text-sm resize-none"
            rows={3}
          ></textarea>
          <button className="absolute left-4 bottom-4 bg-dark text-white p-3 rounded-2xl hover:bg-blue transition-all shadow-lg">
            <Send size={20} />
          </button>
        </div>
      </div>
    </div>
  );
};
export default BookReviews;
