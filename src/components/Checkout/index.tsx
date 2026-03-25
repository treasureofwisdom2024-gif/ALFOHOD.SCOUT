'use client';
import React, { useState } from "react";
import Link from "next/link";
import { useAppSelector } from "@/redux/store";
import { CreditCard, Banknote, MapPin, Truck, ShieldCheck } from "lucide-react";
const Checkout = () => {
  const cartItems = useAppSelector((state) => state.cartReducer?.items || []);
  const [paymentMethod, setPaymentMethod] = useState("cod");
  // حساب الإجمالي
  const subtotal = cartItems.reduce((total: number, item: any) => total + (item.discountedPrice || item.price) * item.quantity, 0);
  const shippingCost = subtotal > 0 ? 35 : 0; // 35 ريال شحن مثلاً
  const finalTotal = subtotal + shippingCost;
  return (
    <div className="bg-gray-50 min-h-screen py-12" dir="rtl">
      <div className="max-w-[1170px] mx-auto px-4">
        <div className="mb-8">
          <h1 className="text-3xl font-black text-dark mb-2">إتمام الطلب 🔒</h1>
          <p className="text-gray-500 font-bold text-sm">أدخل بياناتك بأمان لإتمام عملية الشراء</p>
        </div>
        <div className="flex flex-col lg:flex-row gap-8">
          {/* القسم الأيمن: بيانات العميل والدفع */}
          <div className="flex-[2] space-y-8">
            {/* 1. بيانات التوصيل */}
            <div className="bg-white p-6 sm:p-8 rounded-3xl border border-gray-100 shadow-sm">
              <h2 className="flex items-center gap-2 text-xl font-black text-dark mb-6">
                <MapPin className="text-blue" size={24} />
                عنوان التوصيل
              </h2>
              <form className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <label className="block text-sm font-bold text-dark mb-2">الاسم الأول</label>
                  <input type="text" className="w-full bg-gray-50 border border-gray-200 rounded-2xl py-3 px-4 outline-none focus:border-blue transition-colors" placeholder="محمد" />
                </div>
                <div>
                  <label className="block text-sm font-bold text-dark mb-2">اسم العائلة</label>
                  <input type="text" className="w-full bg-gray-50 border border-gray-200 rounded-2xl py-3 px-4 outline-none focus:border-blue transition-colors" placeholder="الفهد" />
                </div>
                <div>
                  <label className="block text-sm font-bold text-dark mb-2">رقم الجوال</label>
                  <input type="tel" className="w-full bg-gray-50 border border-gray-200 rounded-2xl py-3 px-4 outline-none focus:border-blue transition-colors" placeholder="05xxxxxxxx" dir="ltr" />
                </div>
                <div>
                  <label className="block text-sm font-bold text-dark mb-2">المدينة</label>
                  <select className="w-full bg-gray-50 border border-gray-200 rounded-2xl py-3 px-4 outline-none focus:border-blue transition-colors cursor-pointer">
                    <option>الرياض</option>
                    <option>جدة</option>
                    <option>الدمام</option>
                  </select>
                </div>
                <div className="md:col-span-2">
                  <label className="block text-sm font-bold text-dark mb-2">العنوان بالتفصيل</label>
                  <input type="text" className="w-full bg-gray-50 border border-gray-200 rounded-2xl py-3 px-4 outline-none focus:border-blue transition-colors" placeholder="الحي، الشارع، رقم المبنى..." />
                </div>
              </form>
            </div>
            {/* 2. طرق الدفع */}
            <div className="bg-white p-6 sm:p-8 rounded-3xl border border-gray-100 shadow-sm">
              <h2 className="flex items-center gap-2 text-xl font-black text-dark mb-6">
                <CreditCard className="text-blue" size={24} />
                طريقة الدفع
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* الدفع عند الاستلام */}
                <div 
                  onClick={() => setPaymentMethod("cod")}
                  className={`border-2 rounded-2xl p-4 cursor-pointer transition-all flex items-center gap-4 ${paymentMethod === "cod" ? "border-blue bg-blue/5" : "border-gray-100 bg-gray-50 hover:border-gray-300"}`}
                >
                  <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${paymentMethod === "cod" ? "border-blue" : "border-gray-300"}`}>
                    {paymentMethod === "cod" && <div className="w-3 h-3 bg-blue rounded-full"></div>}
                  </div>
                  <Banknote className={paymentMethod === "cod" ? "text-blue" : "text-gray-400"} size={28} />
                  <div>
                    <p className="font-black text-dark">الدفع عند الاستلام</p>
                    <p className="text-xs text-gray-500 font-bold mt-1">ادفع كاش لمندوب التوصيل</p>
                  </div>
                </div>
                {/* البطاقة الائتمانية */}
                <div 
                  onClick={() => setPaymentMethod("card")}
                  className={`border-2 rounded-2xl p-4 cursor-pointer transition-all flex items-center gap-4 ${paymentMethod === "card" ? "border-blue bg-blue/5" : "border-gray-100 bg-gray-50 hover:border-gray-300"}`}
                >
                  <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${paymentMethod === "card" ? "border-blue" : "border-gray-300"}`}>
                    {paymentMethod === "card" && <div className="w-3 h-3 bg-blue rounded-full"></div>}
                  </div>
                  <CreditCard className={paymentMethod === "card" ? "text-blue" : "text-gray-400"} size={28} />
                  <div>
                    <p className="font-black text-dark">بطاقة ائتمانية / مدى</p>
                    <p className="text-xs text-gray-500 font-bold mt-1">دفع إلكتروني آمن</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          {/* القسم الأيسر: ملخص الطلب */}
          <div className="flex-1">
            <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm sticky top-24">
              <h3 className="text-xl font-black text-dark mb-6 border-b pb-4">ملخص الطلب</h3>
              <div className="space-y-4 mb-6 max-h-[300px] overflow-y-auto pr-2 custom-scrollbar">
                {cartItems.map((item: any, index: number) => (
                  <div key={index} className="flex gap-4 items-center">
                    <div className="w-16 h-16 bg-gray-50 rounded-xl overflow-hidden border border-gray-100 flex-shrink-0">
                      <img src={item.imgs?.previews[0]} alt={item.title} className="w-full h-full object-cover" />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-bold text-dark text-sm truncate">{item.title}</h4>
                      <p className="text-xs text-gray-500 mt-1">الكمية: {item.quantity}</p>
                    </div>
                    <div className="font-black text-blue">
                      {(item.discountedPrice || item.price) * item.quantity} <span className="text-xs">ر.س</span>
                    </div>
                  </div>
                ))}
              </div>
              <div className="border-t border-gray-100 pt-4 space-y-3 mb-6 font-bold text-sm">
                <div className="flex justify-between text-gray-600">
                  <span>المجموع الفرعي</span>
                  <span>{subtotal} ر.س</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>تكلفة الشحن</span>
                  <span>{shippingCost} ر.س</span>
                </div>
                <div className="flex justify-between text-xl font-black text-dark pt-3 border-t border-dashed border-gray-200">
                  <span>الإجمالي الكلي</span>
                  <span className="text-blue">{finalTotal} ر.س</span>
                </div>
              </div>
              <Link href="/success" className="w-full flex items-center justify-center gap-2 bg-blue text-white py-4 rounded-2xl font-black text-lg hover:bg-dark transition-all shadow-lg shadow-blue/20 active:scale-95">
                تأكيد الطلب الآن
                <ShieldCheck size={20} />
              </Link>
              <p className="text-center text-xs text-gray-400 mt-4 flex items-center justify-center gap-1">
                <ShieldCheck size={14} />
                بياناتك محمية ومشفرة بالكامل
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
export default Checkout;
