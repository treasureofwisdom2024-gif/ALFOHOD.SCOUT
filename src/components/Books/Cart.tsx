'use client';
import React from "react";
import { ShoppingBag, X, Trash2, CreditCard, Lock } from "lucide-react";
const Cart = ({ isOpen, onClose }: { isOpen: boolean, onClose: () => void }) => {
  const cartItems = [
    { id: 1, title: "أسرار الفهد في التجارة", price: 49, img: "https://via.placeholder.com/80x110" },
    { id: 2, title: "عصر الذكاء الرقمي", price: 75, img: "https://via.placeholder.com/80x110" },
  ];
  if (!isOpen) return null;
  return (
    <div className="fixed inset-0 z-[1000] flex justify-end">
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={onClose}></div>
      <div className="relative w-full max-w-md bg-white h-full shadow-2xl flex flex-col p-8 animate-in slide-in-from-left duration-300" dir="rtl">
        <div className="flex justify-between items-center mb-10">
          <h2 className="text-2xl font-black text-dark flex items-center gap-2">
            <ShoppingBag className="text-blue" /> سلة الكتب
          </h2>
          <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-full transition-all"><X /></button>
        </div>
        <div className="flex-1 overflow-y-auto space-y-6">
          {cartItems.map((item) => (
            <div key={item.id} className="flex gap-4 group">
              <img src={item.img} className="w-20 h-28 rounded-2xl object-cover shadow-md" />
              <div className="flex-1 py-2">
                <h4 className="font-black text-dark text-sm">{item.title}</h4>
                <p className="text-blue font-black mt-1">{item.price} ر.س</p>
                <button className="text-red-400 mt-4 flex items-center gap-1 text-xs font-bold hover:text-red-600">
                  <Trash2 size={14} /> إزالة
                </button>
              </div>
            </div>
          ))}
        </div>
        <div className="border-t pt-8 mt-auto">
          <div className="flex justify-between items-center mb-6 font-black text-xl text-dark">
            <span>الإجمالي:</span>
            <span className="text-blue">124 ر.س</span>
          </div>
          <button className="w-full bg-dark text-white py-5 rounded-2xl font-black text-lg hover:bg-blue transition-all flex items-center justify-center gap-3 shadow-xl shadow-blue/10">
            <CreditCard size={24} /> إتمام الدفع الآمن
          </button>
          <p className="text-center text-[10px] text-gray-400 mt-4 flex items-center justify-center gap-1">
            <Lock size={12} /> تشفير 256-bit لجميع المعاملات
          </p>
        </div>
      </div>
    </div>
  );
};
export default Cart;
