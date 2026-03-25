'use client';
import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ShoppingBag, Trash2, ArrowLeft, ShieldCheck } from "lucide-react";
interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}
const CartDrawer: React.FC<CartDrawerProps> = ({ isOpen, onClose }) => {
  // بيانات تجريبية لكتاب في السلة
  const cartItems = [
    { id: 1, title: "أسرار الفهد الرقمي", price: 49, img: "https://via.placeholder.com/100x140" }
  ];
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* الخلفية المظلمة */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-dark/40 backdrop-blur-sm z-[200]"
          />
          {/* نافذة السلة */}
          <motion.div 
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed right-0 top-0 h-full w-full max-w-md bg-white z-[201] shadow-2xl flex flex-col"
            dir="rtl"
          >
            {/* الهيدر */}
            <div className="p-8 border-b border-gray-100 flex justify-between items-center">
              <div className="flex items-center gap-3">
                <ShoppingBag className="text-blue" />
                <h2 className="text-2xl font-black text-dark tracking-tighter">حقيبة الفهد</h2>
              </div>
              <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-full transition-all">
                <X size={24} />
              </button>
            </div>
            {/* محتويات السلة */}
            <div className="flex-1 overflow-y-auto p-8 space-y-6">
              {cartItems.map((item) => (
                <div key={item.id} className="flex gap-4 p-4 rounded-3xl border border-gray-50 hover:border-blue/20 transition-all group">
                  <img src={item.img} className="w-20 h-28 object-cover rounded-xl shadow-md" />
                  <div className="flex flex-col justify-between flex-1 py-1">
                    <div>
                      <h3 className="font-black text-lg text-dark group-hover:text-blue transition-colors">{item.title}</h3>
                      <p className="text-blue font-black mt-1">{item.price} ر.س</p>
                    </div>
                    <button className="text-gray-300 hover:text-red-500 flex items-center gap-1 text-xs font-bold transition-all">
                      <Trash2 size={14} /> إزالة من الحقيبة
                    </button>
                  </div>
                </div>
              ))}
            </div>
            {/* المجموع والدفع */}
            <div className="p-8 bg-gray-50/50 border-t border-gray-100 space-y-6">
              <div className="flex justify-between items-center">
                <span className="text-gray-400 font-bold">المجموع الإجمالي</span>
                <span className="text-3xl font-black text-dark">49 <span className="text-sm text-blue">ر.س</span></span>
              </div>
              <div className="space-y-3">
                <button className="w-full bg-blue text-white py-5 rounded-2xl font-black text-lg hover:scale-[1.02] transition-all flex items-center justify-center gap-3 shadow-xl shadow-blue/20">
                  إتمام الشراء <ArrowLeft size={20} />
                </button>
                <div className="flex items-center justify-center gap-2 text-[10px] text-gray-400 font-black uppercase tracking-widest">
                  <ShieldCheck size={14} className="text-blue" /> دفع آمن 100% عبر بطاقات مدى وفيزا
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};
export default CartDrawer;
