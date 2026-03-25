'use client';
import React, { useState } from "react";
import { 
  LayoutDashboard, 
  ShoppingBag, 
  Layers, 
  PlusCircle, 
  PackageCheck, 
  LogOut,
  ChevronLeft
} from "lucide-react";
// استيراد المكونات التي أنشأناها
import ProductsList from "./ProductsList";
import AddProduct from "./AddProduct";
import CategoriesManager from "./CategoriesManager";
const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState("stats");
  // قائمة التنقل الجانبية
  const menuItems = [
    { id: "stats", label: "الرئيسية", icon: <LayoutDashboard size={20}/> },
    { id: "products", label: "قائمة المنتجات", icon: <ShoppingBag size={20}/> },
    { id: "add", label: "إضافة منتج", icon: <PlusCircle size={20}/> },
    { id: "categories", label: "الأقسام", icon: <Layers size={20}/> },
    { id: "orders", label: "الطلبات", icon: <PackageCheck size={20}/> },
  ];
  return (
    <div className="min-h-screen bg-[#F8FAFC] flex" dir="rtl">
      {/* Sidebar - القائمة الجانبية الفخمة */}
      <aside className="w-72 bg-dark text-white p-8 hidden lg:flex flex-col sticky top-0 h-screen">
        <div className="text-3xl font-black mb-12 italic tracking-tighter">
          ALFOHOD<span className="text-blue">.</span>
        </div>
        <nav className="flex-1 space-y-2">
          {menuItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center gap-4 px-6 py-4 rounded-2xl font-bold transition-all ${
                activeTab === item.id 
                ? "bg-blue text-white shadow-lg shadow-blue/20 translate-x-[-8px]" 
                : "text-gray-400 hover:bg-white/5 hover:text-white"
              }`}
            >
              {item.icon}
              {item.label}
            </button>
          ))}
        </nav>
        <button className="flex items-center gap-4 px-6 py-4 text-red-400 font-bold hover:bg-red-500/10 rounded-2xl transition-all mt-auto">
          <LogOut size={20}/> تسجيل الخروج
        </button>
      </aside>
      {/* المحتوى المتغير بناءً على التبويب النشط */}
      <main className="flex-1 p-6 md:p-12 overflow-y-auto">
        <header className="mb-10 flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-black text-dark tracking-tight leading-none">
              {menuItems.find(i => i.id === activeTab)?.label} 🐆
            </h1>
            <p className="text-gray-400 font-bold mt-2 text-sm">مرحباً بك في مركز قيادة الفهد</p>
          </div>
          <div className="bg-white p-2 rounded-2xl border border-gray-100 shadow-sm flex items-center gap-3 px-4">
             <div className="w-10 h-10 bg-dark rounded-xl flex items-center justify-center text-blue font-black">A</div>
             <span className="font-black text-sm text-dark hidden md:block">أدمن الفهد</span>
          </div>
        </header>
        {/* عرض المكون بناءً على الاختيار */}
        <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
          {activeTab === "stats" && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* كروت إحصائيات سريعة */}
              <div className="bg-white p-8 rounded-[35px] border border-gray-100 shadow-sm">
                <p className="text-gray-400 font-bold">مبيعات اليوم</p>
                <h2 className="text-3xl font-black text-dark mt-2">2,450 ر.س</h2>
              </div>
              <div className="bg-blue text-white p-8 rounded-[35px] shadow-xl shadow-blue/20">
                <p className="opacity-80 font-bold">طلبات بانتظار الشحن</p>
                <h2 className="text-3xl font-black mt-2 text-white">18 طلب</h2>
              </div>
              <div className="bg-dark text-white p-8 rounded-[35px] shadow-xl">
                <p className="text-gray-400 font-bold">إجمالي العملاء</p>
                <h2 className="text-3xl font-black mt-2 text-blue">1,240</h2>
              </div>
            </div>
          )}
          {activeTab === "products" && <ProductsList />}
          {activeTab === "add" && <AddProduct />}
          {activeTab === "categories" && <CategoriesManager />}
          {activeTab === "orders" && (
            <div className="bg-white p-20 rounded-[40px] text-center border-2 border-dashed border-gray-100">
               <PackageCheck size={60} className="mx-auto text-gray-200 mb-4" />
               <h3 className="text-xl font-black text-gray-400">قريباً: نظام تتبع الطلبات المباشر</h3>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};
export default AdminDashboard;
