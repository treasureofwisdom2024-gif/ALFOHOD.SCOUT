'use client';
import React from "react";
import { Package, CheckCircle2, Clock, DollarSign, User, ExternalLink } from "lucide-react";
const OrdersList = () => {
  const orders = [
    { id: "#7842", customer: "فيصل السهلي", book: "أسرار الفهد", price: 49, status: "مكتمل", date: "اليوم، 2:30 م" },
    { id: "#7841", customer: "أمل الغامدي", book: "عصر الذكاء", price: 75, status: "مكتمل", date: "اليوم، 1:15 م" },
    { id: "#7840", customer: "ياسر القحطاني", book: "سيكولوجية البيع", price: 35, status: "بانتظار الدفع", date: "أمس، 11:00 م" },
  ];
  return (
    <div className="space-y-8 animate-in fade-in duration-700" dir="rtl">
      {/* بطاقات ملخص سريعة للطلبات */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-8 rounded-[35px] border border-gray-100 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-gray-400 font-bold text-sm">مبيعات الشهر</p>
            <h3 className="text-3xl font-black text-dark mt-1">12,450 <small className="text-xs">ر.س</small></h3>
          </div>
          <div className="w-14 h-14 bg-green-50 text-green-500 rounded-2xl flex items-center justify-center">
            <DollarSign size={28} />
          </div>
        </div>
        <div className="bg-white p-8 rounded-[35px] border border-gray-100 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-gray-400 font-bold text-sm">طلبات اليوم</p>
            <h3 className="text-3xl font-black text-dark mt-1">24 <small className="text-xs">طلب</small></h3>
          </div>
          <div className="w-14 h-14 bg-blue/5 text-blue rounded-2xl flex items-center justify-center">
            <Package size={28} />
          </div>
        </div>
        <div className="bg-dark text-white p-8 rounded-[35px] shadow-xl flex items-center justify-between">
          <div>
            <p className="text-gray-400 font-bold text-sm">كتب محملة</p>
            <h3 className="text-3xl font-black text-blue mt-1">1,050 <small className="text-xs">مرة</small></h3>
          </div>
          <div className="w-14 h-14 bg-white/10 text-white rounded-2xl flex items-center justify-center">
            <CheckCircle2 size={28} />
          </div>
        </div>
      </div>
      {/* جدول العمليات الأخير */}
      <div className="bg-white rounded-[40px] border border-gray-100 shadow-sm overflow-hidden">
        <div className="p-8 border-b border-gray-50 flex justify-between items-center">
          <h3 className="text-xl font-black text-dark">آخر عمليات الشراء 💳</h3>
          <button className="text-blue font-black text-xs hover:underline">تحميل تقرير Excel</button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-right border-collapse">
            <thead>
              <tr className="bg-gray-50/50 text-gray-400 font-bold text-xs">
                <th className="p-6">رقم الطلب</th>
                <th className="p-6">العميل</th>
                <th className="p-6">الكتاب</th>
                <th className="p-6">المبلغ</th>
                <th className="p-6">الحالة</th>
                <th className="p-6 text-center">التاريخ</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50 font-bold text-sm text-gray-600">
              {orders.map((order) => (
                <tr key={order.id} className="hover:bg-blue/[0.01] transition-colors group">
                  <td className="p-6 text-dark font-black">{order.id}</td>
                  <td className="p-6 flex items-center gap-2">
                    <div className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center text-[10px] text-blue"><User size={14}/></div>
                    {order.customer}
                  </td>
                  <td className="p-6 text-blue">{order.book}</td>
                  <td className="p-6 font-black text-dark">{order.price} ر.س</td>
                  <td className="p-6">
                    <span className={`px-4 py-1.5 rounded-full text-[10px] font-black flex items-center gap-1 w-fit ${
                      order.status === "مكتمل" ? "bg-green-100 text-green-600" : "bg-orange-100 text-orange-600"
                    }`}>
                      {order.status === "مكتمل" ? <CheckCircle2 size={12}/> : <Clock size={12}/>}
                      {order.status}
                    </span>
                  </td>
                  <td className="p-6 text-center text-gray-400 text-xs italic">{order.date}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
export default OrdersList;
