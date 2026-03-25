'use client'
import React, { useState } from "react";
const OrderManager = () => {
  // „Õ«ﬂ«… ··ÿ·»«  „— »… “„‰Ì«
  const [orders, setOrders] = useState([
    { id: "#1001", time: "10:30 AM", customer: "«·ﬁ«∆œ „Õ„Êœ", items: "»œ·… »Õ—Ì… XL", status: "ﬁÌœ «·«‰ Ÿ«—" },
    { id: "#1002", time: "10:45 AM", customer: "ﬂ‘«› Ì«”Ì‰", items: "ﬂÊ ‘Ì „ﬁ«” 42", status: "Ã«—Ì «· ÃÂÌ“" },
  ]);
  const updateStatus = (id, newStatus) => {
    setOrders(orders.map(order => order.id === id ? { ...order, status: newStatus } : order));
  };
  return (
    <div className="p-6 bg-white rounded-3xl shadow-lg border border-gray-100" dir="rtl">
      <div className="flex justify-between items-center mb-8">
        <h2 className="text-2xl font-black text-dark">≈œ«—… ÿ·»«  «·›ÂÊœ ??</h2>
        <span className="bg-green/10 text-green px-4 py-1 rounded-full text-sm font-bold">
          ·œÌﬂ {orders.filter(o => o.status === 'ﬁÌœ «·«‰ Ÿ«—').length} ÿ·»«  ÃœÌœ…
        </span>
      </div>
      <div className="space-y-4">
        {orders.map((order) => (
          <div key={order.id} className="p-5 border rounded-2xl flex flex-wrap justify-between items-center hover:bg-gray-50 transition-all">
            <div className="flex gap-6 items-center">
              <div className="text-center bg-gray-100 p-3 rounded-xl min-w-[80px]">
                <p className="text-[10px] text-body">Êﬁ  «·ÿ·»</p>
                <p className="font-bold text-dark">{order.time}</p>
              </div>
              <div>
                <h3 className="font-bold text-lg text-dark">{order.customer} <span className="text-gray-400 text-xs">{order.id}</span></h3>
                <p className="text-sm text-body">«·„Õ ÊÏ: {order.items}</p>
              </div>
            </div>
            <div className="flex gap-2 mt-4 lg:mt-0">
              {/* √“—«— «· Õﬂ„ ›Ì «·Õ«·… */}
              <button onClick={() => updateStatus(order.id, 'Ã«—Ì «· ÃÂÌ“')} className="px-4 py-2 bg-orange-500 text-white rounded-lg text-xs font-bold hover:bg-orange-600"> ÃÂÌ“ ???</button>
              <button onClick={() => updateStatus(order.id, 'Œ—Ã ··‘Õ‰')} className="px-4 py-2 bg-blue-500 text-white rounded-lg text-xs font-bold hover:bg-blue-600">‘Õ‰ ??</button>
              <button onClick={() => updateStatus(order.id, ' „ «·«” ·«„')} className="px-4 py-2 bg-green text-white rounded-lg text-xs font-bold hover:bg-dark">«” ·„ ?</button>
            </div>
            <div className="min-w-[100px] text-left">
               <span className={\px-3 py-1 rounded-full text-[10px] font-bold \\}>
                 {order.status}
               </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
export default OrderManager;
