'use client';
import React, { useEffect } from "react";
import { ShieldAlert, X, Lock } from "lucide-react";
const SecurePreview = ({ onClose }: { onClose: () => void }) => {
  useEffect(() => {
    // تعطيل كليك يمين ومنع الاختصارات
    const handleContextMenu = (e: MouseEvent) => e.preventDefault();
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.ctrlKey && (e.key === 'p' || e.key === 's' || e.key === 'c')) e.preventDefault();
    };
    document.addEventListener("contextmenu", handleContextMenu);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("contextmenu", handleContextMenu);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);
  return (
    <div className="fixed inset-0 z-[999] bg-black/90 backdrop-blur-sm flex flex-col items-center justify-center p-4" dir="rtl">
      <div className="w-full max-w-4xl flex justify-between items-center mb-4 text-white">
        <div className="flex items-center gap-2 bg-red-500/20 text-red-500 px-4 py-1 rounded-full border border-red-500/30">
          <ShieldAlert size={16} />
          <span className="text-xs font-black">معاينة آمنة - النسخ محظور</span>
        </div>
        <button onClick={onClose} className="p-2 hover:bg-white/10 rounded-full transition-all"><X size={24} /></button>
      </div>
      <div className="relative w-full max-w-2xl aspect-[3/4] bg-white rounded-3xl overflow-hidden shadow-2xl select-none">
        {/* العلامة المائية */}
        <div className="absolute inset-0 z-50 pointer-events-none opacity-[0.05] flex flex-wrap gap-10 justify-center items-center rotate-[-30deg]">
           {Array(30).fill(0).map((_, i) => <span key={i} className="text-xl font-black">ALFOHOD LIBRARY</span>)}
        </div>
        <div className="p-12 text-dark">
          <h2 className="text-2xl font-black mb-6 border-b pb-4">مقدمة الكتاب...</h2>
          <p className="leading-loose font-bold text-gray-600">هذا النص يظهر كمعاينة فقط. نظام الفهد يحمي محتواك من النسخ والتصوير لضمان حقوقك الملكية...</p>
          <div className="mt-20 p-10 bg-gray-50 rounded-2xl border-2 border-dashed border-gray-200 text-center">
            <Lock className="mx-auto text-gray-300 mb-4" size={40} />
            <p className="text-gray-400 font-bold">باقي الصفحات مقفولة.. اشترِ الكتاب لفتح المحتوى كاملاً</p>
          </div>
        </div>
      </div>
    </div>
  );
};
export default SecurePreview;
