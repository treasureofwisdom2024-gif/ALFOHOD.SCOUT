'use client';
import React, { useState } from "react";
import { Layers, Plus, Trash2, Edit3, FolderPlus, Search } from "lucide-react";
const CategoriesManager = () => {
  // بيانات تجريبية للأقسام
  const [categories, setCategories] = useState([
    { id: 1, name: "ساعات فخمة", count: 12, slug: "luxury-watches" },
    { id: 2, name: "إكسسوارات رجالية", count: 25, slug: "men-accessories" },
    { id: 3, name: "حقائب جلدية", count: 8, slug: "leather-bags" },
  ]);
  return (
    <div className="space-y-8" dir="rtl">
      {/* رأس الصفحة والإضافة السريعة */}
      <div className="bg-white rounded-[35px] p-8 border border-gray-100 shadow-sm flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 bg-blue/10 text-blue rounded-2xl flex items-center justify-center">
            <Layers size={28} />
          </div>
          <div>
            <h2 className="text-2xl font-black text-dark">أقسام المتجر 📂</h2>
            <p className="text-gray-400 font-bold text-sm">إدارة وتصنيف منتجات الفهد</p>
          </div>
        </div>
        <div className="flex w-full md:w-auto gap-2">
          <input 
            type="text" 
            placeholder="اسم القسم الجديد..." 
            className="flex-1 md:w-64 bg-gray-50 border-2 border-transparent rounded-2xl px-6 py-4 outline-none focus:border-blue transition-all font-bold text-sm"
          />
          <button className="bg-blue text-white p-4 rounded-2xl hover:bg-dark transition-all shadow-lg shadow-blue/20 active:scale-90">
            <FolderPlus size={24} />
          </button>
        </div>
      </div>
      {/* قائمة الأقسام */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {categories.map((cat) => (
          <div key={cat.id} className="bg-white p-6 rounded-[30px] border border-gray-100 shadow-sm hover:shadow-xl hover:shadow-blue/5 transition-all group relative overflow-hidden">
            <div className="absolute top-0 right-0 w-2 h-full bg-blue opacity-0 group-hover:opacity-100 transition-opacity"></div>
            <div className="flex justify-between items-start mb-4">
              <div className="w-10 h-10 bg-gray-50 rounded-xl flex items-center justify-center text-gray-400 group-hover:text-blue transition-colors">
                <Layers size={20} />
              </div>
              <div className="flex gap-2">
                <button className="p-2 text-gray-300 hover:text-blue transition-colors"><Edit3 size={18}/></button>
                <button className="p-2 text-gray-300 hover:text-red-500 transition-colors"><Trash2 size={18}/></button>
              </div>
            </div>
            <h3 className="text-xl font-black text-dark mb-1">{cat.name}</h3>
            <p className="text-blue font-black text-xs uppercase tracking-widest">{cat.slug}</p>
            <div className="mt-6 pt-4 border-t border-gray-50 flex justify-between items-center text-sm font-bold">
              <span className="text-gray-400">عدد المنتجات</span>
              <span className="bg-dark text-white px-3 py-1 rounded-full text-[10px]">{cat.count} منتج</span>
            </div>
          </div>
        ))}
        {/* كرت "إضافة قسم" فارغ */}
        <div className="border-2 border-dashed border-gray-100 rounded-[30px] p-6 flex flex-col items-center justify-center text-gray-300 hover:border-blue hover:text-blue transition-all cursor-pointer group">
          <div className="w-12 h-12 rounded-full border-2 border-dashed border-current flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
            <Plus size={24} />
          </div>
          <span className="font-black text-sm">إضافة تصنيف جديد</span>
        </div>
      </div>
    </div>
  );
};
export default CategoriesManager;
