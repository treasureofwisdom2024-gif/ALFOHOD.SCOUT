'use client';
import React from "react";
import { Package, Truck, MapPin, CreditCard, Calendar, CheckCircle2, ChevronRight } from "lucide-react";
const OrderDetails = () => {
  // بيانات تجريبية (Mock Data) - لاحقاً سنربطها بالـ Database
  const order = {
    id: "ALF-78920",
    date: "25 مارس 2026",
    status: "جاري التجهيز",
    total: 1250,
    items: [
      { id: 1, name: "ساعة الفهد السوداء - إصدار محدود", price: 850, quantity: 1, img: "https://via.placeholder.com/100" },
      { id: 2, name: "محفظة جلد طبيعي", price: 400, quantity: 1, img: "https://via.placeholder.com/100" }
    ],
    shipping: {
      address: "حي الملقا، شارع الأمير محمد بن سعد",
      city: "الرياض",
      phone: "05XXXXXXXX"
    }
  };
  return (
    <div className="max-w-[900px] mx-auto p-4 md:p-8" dir="rtl">
      {/* رأس الصفحة */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-4">
        <div>
          <h1 className="text-3xl font-black text-dark flex items-center gap-3">
            <Package className="text-blue" size={32} />
            تفاصيل الطلب <span className="text-blue">#{order.id}</span>
          </h1>
          <p className="text-gray-400 font-bold mt-2 flex items-center gap-2">
            <Calendar size={16} /> تم الطلب في {order.date}
          </p>
        </div>
        <div className="bg-blue/10 text-blue px-6 py-2 rounded-full font-black text-sm animate-pulse">
          {order.status}
        </div>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* القسم الأيمن: المنتجات */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white rounded-[30px] p-6 border border-gray-100 shadow-sm">
            <h3 className="font-black text-xl mb-6 border-b pb-4">المنتجات ({order.items.length})</h3>
            <div className="space-y-6">
              {order.items.map((item) => (
                <div key={item.id} className="flex items-center gap-4 group">
                  <div className="w-20 h-20 bg-gray-50 rounded-2xl overflow-hidden border border-gray-100 transition-transform group-hover:scale-105">
                    <img src={item.img} alt={item.name} className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-bold text-dark group-hover:text-blue transition-colors">{item.name}</h4>
                    <p className="text-sm text-gray-400 font-medium">الكمية: {item.quantity}</p>
                  </div>
                  <div className="font-black text-dark">
                    {item.price} <span className="text-[10px]">ر.س</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
          {/* تتبع الطلب (Timeline) بسيط */}
          <div className="bg-white rounded-[30px] p-6 border border-gray-100 shadow-sm">
            <h3 className="font-black text-xl mb-6">حالة التوصيل</h3>
            <div className="flex items-center justify-between relative">
               <div className="flex flex-col items-center z-10">
                 <div className="w-10 h-10 bg-blue text-white rounded-full flex items-center justify-center shadow-lg shadow-blue/30"><CheckCircle2 size={20}/></div>
                 <span className="text-[10px] font-black mt-2 text-dark">تم الطلب</span>
               </div>
               <div className="flex-1 h-1 bg-blue mx-2"></div>
               <div className="flex flex-col items-center z-10">
                 <div className="w-10 h-10 bg-blue text-white rounded-full flex items-center justify-center shadow-lg shadow-blue/30"><Truck size={20}/></div>
                 <span className="text-[10px] font-black mt-2 text-dark">جاري التجهيز</span>
               </div>
               <div className="flex-1 h-1 bg-gray-100 mx-2"></div>
               <div className="flex flex-col items-center z-10 opacity-30">
                 <div className="w-10 h-10 bg-gray-200 text-gray-400 rounded-full flex items-center justify-center"><Package size={20}/></div>
                 <span className="text-[10px] font-black mt-2">تم التوصيل</span>
               </div>
            </div>
          </div>
        </div>
        {/* القسم الأيسر: معلومات الشحن والدفع */}
        <div className="space-y-6">
          <div className="bg-dark text-white rounded-[30px] p-6 shadow-xl relative overflow-hidden">
            <div className="absolute top-0 left-0 w-24 h-24 bg-blue/20 rounded-full blur-3xl"></div>
            <h3 className="font-black text-lg mb-6 flex items-center gap-2">
              <MapPin size={20} className="text-blue" /> عنوان الشحن
            </h3>
            <p className="text-sm font-bold text-gray-300 leading-relaxed">
              {order.shipping.address}<br />
              {order.shipping.city}<br />
              هاتف: {order.shipping.phone}
            </p>
          </div>
          <div className="bg-white rounded-[30px] p-6 border border-gray-100 shadow-sm">
            <h3 className="font-black text-lg mb-4 flex items-center gap-2">
              <CreditCard size={20} className="text-blue" /> ملخص الحساب
            </h3>
            <div className="space-y-3 font-bold text-sm">
              <div className="flex justify-between text-gray-500">
                <span>المجموع</span>
                <span>{order.total - 50} ر.س</span>
              </div>
              <div className="flex justify-between text-gray-500">
                <span>الشحن</span>
                <span>50 ر.س</span>
              </div>
              <div className="flex justify-between text-xl font-black text-dark pt-3 border-t">
                <span>الإجمالي الكلي</span>
                <span className="text-blue">{order.total} ر.س</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
export default OrderDetails;
