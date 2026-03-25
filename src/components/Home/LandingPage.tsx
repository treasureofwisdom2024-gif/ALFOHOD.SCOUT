'use client';
import React from "react";
import { motion } from "framer-motion";
import { BookOpen, ShieldCheck, Zap, Trophy, ArrowLeft } from "lucide-react";
const LandingPage = () => {
  return (
    <div className="min-h-screen bg-white font-sans selection:bg-blue selection:text-white" dir="rtl">
      {/* هيدر هادئ */}
      <nav className="flex justify-between items-center px-8 py-6 max-w-7xl mx-auto">
        <div className="text-3xl font-black italic text-dark tracking-tighter">ALFOHOD<span className="text-blue">.</span></div>
        <button className="bg-dark text-white px-8 py-3 rounded-2xl font-black text-sm hover:bg-blue transition-all">دخول</button>
      </nav>
      <section className="relative pt-20 pb-32 px-8 overflow-hidden">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* محتوى نصي متحرك */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="text-right z-10"
          >
            <div className="inline-flex items-center gap-2 bg-blue/10 text-blue px-4 py-2 rounded-full text-xs font-black mb-6">
              <Trophy size={14} /> أقوى مكتبة رقمية في 2026
            </div>
            <h1 className="text-6xl md:text-8xl font-black text-dark mb-8 leading-[1] tracking-tighter">
              انطلق بقوة <span className="text-blue italic">الفهد</span> <br/> في عالم المعرفة 🐆
            </h1>
            <p className="text-xl text-gray-500 font-bold mb-12 leading-relaxed max-w-lg">
              لا نبيع مجرد كتب، نحن نصنع مستقبلك الرقمي بأدوات حصرية وحماية لا تُخترق.
            </p>
            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-dark text-white px-10 py-6 rounded-3xl font-black text-xl hover:bg-blue transition-all shadow-2xl flex items-center gap-3"
            >
              ابدأ رحلتك الآن <ArrowLeft />
            </motion.button>
          </motion.div>
          {/* صورة الكتاب مع تأثير تعويم (Floating) */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.8, rotate: -5 }}
            animate={{ opacity: 1, scale: 1, rotate: 2 }}
            transition={{ duration: 1, ease: "backOut" }}
            className="relative"
          >
            <motion.div 
              animate={{ y: [0, -20, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="relative aspect-[3/4] max-w-[450px] mx-auto bg-white rounded-[50px] shadow-[0_60px_100px_-20px_rgba(0,0,0,0.2)] border border-gray-100 overflow-hidden"
            >
              <img src="https://via.placeholder.com/600x800" className="w-full h-full object-cover" alt="Book" />
            </motion.div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};
export default LandingPage;
