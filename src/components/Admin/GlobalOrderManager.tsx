'use client'
import React, { useState, useEffect } from "react";
const GlobalOrderManager = () => {
  const [orders, setOrders] = useState([
    { id: "FH-901", time: new Date(Date.now() - 1000 * 60 * 45), customer: "ﬁ«∆œ »Õ—Ì Ì«”—", items: "“Ì »Õ—Ì ﬂ«„·", status: "Unprocessed", priority: "High" },
    { id: "FH-902", time: new Date(Date.now() - 1000 * 60 * 10), customer: "ﬂ‘«› ÃÊÌ „«“‰", items: "»Ê’·… «Õ —«›Ì…", status: "Picking", priority: "Normal" }
  ]);
  return (
    <div className="min-h-screen bg-[#F0F2F5] p-6 font-sans" dir="rtl">
      {/* Header: Global Stats */}
      <div className="max-w-7xl mx-auto mb-8 grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white p-5 rounded-2xl shadow-sm border-r-4 border-red-500">
          <p className="text-gray-400 text-xs font-bold">„ √Œ— ( Ã«Ê“ SLA)</p>
          <h4 className="text-2xl font-black text-red-600">1 ÿ·»</h4>
        </div>
        <div className="bg-white p-5 rounded-2xl shadow-sm border-r-4 border-blue-500">
          <p className="text-gray-400 text-xs font-bold">ﬁÌœ «· ÃÂÌ“ «·¬‰</p>
          <h4 className="text-2xl font-black text-blue-600">5 ÿ·»« </h4>
        </div>
        <div className="bg-white p-5 rounded-2xl shadow-sm border-r-4 border-green">
          <p className="text-gray-400 text-xs font-bold">Ã«Â“ ·· ”·Ì„ ··„‰œÊ»</p>
          <h4 className="text-2xl font-black text-green">12 ÿ·»</h4>
        </div>
        <div className="bg-dark p-5 rounded-2xl shadow-sm text-white">
          <p className="text-gray-400 text-xs font-bold">„ Ê”ÿ Êﬁ  «· ‰›Ì–</p>
          <h4 className="text-2xl font-black underline decoration-green">18 œﬁÌﬁ…</h4>
        </div>
      </div>
      {/* Pipeline Logic: The "Lanes" Concept (Kanban Style) */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Lane 1: New & Unprocessed (The Queue) */}
        <div className="space-y-4">
          <h3 className="flex items-center gap-2 font-black text-dark pb-2 border-b-2 border-red-500 w-fit">
            ?? ﬁ«∆„… «·«‰ Ÿ«— («· — Ì» «·“„‰Ì)
          </h3>
          {orders.filter(o => o.status === 'Unprocessed').map(order => (
            <div key={order.id} className="bg-white p-4 rounded-xl shadow-md border-r-8 border-red-600 animate-pulse">
              <div className="flex justify-between text-[10px] text-gray-400 mb-2">
                <span>{order.id}</span>
                <span>„‰– {Math.floor((new Date().getTime() - order.time.getTime())/60000)} œﬁÌﬁ…</span>
              </div>
              <p className="font-bold text-dark">{order.customer}</p>
              <p className="text-xs text-gray-500 mb-4">{order.items}</p>
              <button className="w-full bg-dark text-white py-2 rounded-lg text-xs font-bold hover:bg-green">»œ¡ «·”Õ» (Picking)</button>
            </div>
          ))}
        </div>
        {/* Lane 2: Processing (The Work) */}
        <div className="space-y-4">
          <h3 className="flex items-center gap-2 font-black text-dark pb-2 border-b-2 border-blue-500 w-fit">
            ?? ﬁÌœ «· ÃÂÌ“ Ê«· €·Ì›
          </h3>
          {orders.filter(o => o.status === 'Picking').map(order => (
            <div key={order.id} className="bg-white p-4 rounded-xl shadow-md border-r-8 border-blue-500">
              <div className="flex justify-between text-[10px] text-gray-400 mb-2 font-mono">
                <span>{order.id}</span>
                <span className="text-blue-600 font-bold italic">«·„”ƒÊ·: «·ﬁ«∆œ ⁄·Ì</span>
              </div>
              <p className="font-bold text-dark">{order.customer}</p>
              <div className="mt-4 flex gap-2">
                 <button className="flex-1 bg-gray-100 text-dark py-2 rounded-lg text-[10px] font-bold">ÿ»«⁄… «·»Ê·Ì’…</button>
                 <button className="flex-1 bg-blue-600 text-white py-2 rounded-lg text-[10px] font-bold">Ã«Â“ ··‘Õ‰</button>
              </div>
            </div>
          ))}
        </div>
        {/* Lane 3: Shipping & Tracking (The Finance Control) */}
        <div className="space-y-4 text-right">
          <h3 className="flex items-center gap-2 font-black text-dark pb-2 border-b-2 border-green w-fit">
            ?? „⁄ «·„‰œÊ» („ «»⁄… «·„Õ«”»)
          </h3>
          <div className="bg-green/5 p-4 rounded-xl border border-green/20">
             <p className="text-xs text-green font-bold"> Õ  «· Õ’Ì·: 4,500 EGP</p>
             <p className="text-[10px] text-gray-500 mt-1">«·„Õ«”» Ì «»⁄ Õ«·… «·Ê’Ê· «·¬‰..</p>
          </div>
        </div>
      </div>
    </div>
  );
};
export default GlobalOrderManager;
