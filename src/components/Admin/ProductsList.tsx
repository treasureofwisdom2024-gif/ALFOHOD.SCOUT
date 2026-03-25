'use client';
import React from "react";
import { Edit, Trash2, Eye, BookOpen, Download, Plus } from "lucide-react";
const BooksList = () => {
  const books = [
    { id: 1, title: "أسرار الفهد في التجارة", author: "أحمد الفهد", price: 49, sales: 120, status: "منشور", img: "https://via.placeholder.com/50x70" },
    { id: 2, name: "ريادة الأعمال الرقمية", author: "سارة علي", price: 85, sales: 45, status: "مسودة", img: "https://via.placeholder.com/50x70" },
  ];
  return (
    <div className="space-y-6" dir="rtl">
      <div className="bg-white rounded-[35px] overflow-hidden border border-gray-100 shadow-sm">
        <table className="w-full text-right">
          <thead>
            <tr className="bg-gray-50 text-gray-400 font-bold text-xs uppercase">
              <th className="px-6 py-5">الكتاب</th>
              <th className="px-6 py-5">المؤلف</th>
              <th className="px-6 py-5">السعر</th>
              <th className="px-6 py-5">المبيعات</th>
              <th className="px-6 py-5 text-center">الإجراءات</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50">
            {books.map((book) => (
              <tr key={book.id} className="hover:bg-blue/[0.02] transition-colors">
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <img src={book.img} className="w-10 h-14 rounded-lg object-cover shadow-sm" />
                    <span className="font-black text-dark text-sm">{book.title}</span>
                  </div>
                </td>
                <td className="px-6 py-4 font-bold text-gray-500 text-sm">{book.author}</td>
                <td className="px-6 py-4 font-black text-blue">{book.price} ر.س</td>
                <td className="px-6 py-4 font-bold text-gray-400 italic">{book.sales} مبيعة</td>
                <td className="px-6 py-4">
                  <div className="flex justify-center gap-2">
                    <button className="p-2 bg-gray-50 text-gray-400 rounded-xl hover:text-blue hover:bg-blue/10 transition-all"><BookOpen size={18}/></button>
                    <button className="p-2 bg-gray-50 text-gray-400 rounded-xl hover:text-red-500 transition-all"><Trash2 size={18}/></button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
export default BooksList;
