'use client';
import React, { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Lock, ArrowRight, ShieldCheck, UserPlus } from "lucide-react";
export default function AuthPage() {
  const [isLogin, setIsLogin] = useState(true);
  return (
    <div className="min-h-screen bg-dark flex items-center justify-center p-6 relative overflow-hidden" dir="rtl">
      {/* خلفية فنية (دخان أزرق) */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue/20 rounded-full blur-[120px]"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-blue/10 rounded-full blur-[120px]"></div>
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-md bg-white/5 backdrop-blur-xl border border-white/10 rounded-[40px] p-10 shadow-2xl relative z-10"
      >
        <div className="text-center mb-10">
          <h2 className="text-3xl font-black text-white italic mb-2 tracking-tighter">
            ALFOHOD<span className="text-blue">.</span>
          </h2>
          <p className="text-gray-400 font-bold text-sm">
            {isLogin ? "مرحباً بك مجدداً في عرين المعرفة" : "انضم الآن لمجتمع الفهود الرقمي"}
          </p>
        </div>
        <form className="space-y-6">
          {!isLogin && (
            <div className="relative">
              <input type="text" placeholder="الاسم الكامل" className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pr-12 pl-4 text-white outline-none focus:border-blue transition-all font-bold placeholder:text-gray-600" />
              <UserPlus className="absolute right-4 top-4 text-gray-500" size={20} />
            </div>
          )}
          <div className="relative">
            <input type="email" placeholder="البريد الإلكتروني" className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pr-12 pl-4 text-white outline-none focus:border-blue transition-all font-bold placeholder:text-gray-600" />
            <Mail className="absolute right-4 top-4 text-gray-500" size={20} />
          </div>
          <div className="relative">
            <input type="password" placeholder="كلمة المرور" className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pr-12 pl-4 text-white outline-none focus:border-blue transition-all font-bold placeholder:text-gray-600" />
            <Lock className="absolute right-4 top-4 text-gray-500" size={20} />
          </div>
          <button className="w-full bg-blue text-white py-5 rounded-2xl font-black text-lg hover:shadow-[0_0_20px_rgba(59,130,246,0.5)] hover:scale-[1.02] transition-all flex items-center justify-center gap-3">
            {isLogin ? "دخول سريع" : "إنشاء حساب"} <ArrowRight size={20} />
          </button>
        </form>
        <div className="mt-8 text-center">
          <button 
            onClick={() => setIsLogin(!isLogin)}
            className="text-gray-400 font-bold hover:text-white transition-colors text-sm"
          >
            {isLogin ? "ليس لديك حساب؟ سجل الآن" : "لديك حساب بالفعل؟ سجل دخول"}
          </button>
        </div>
        <div className="mt-10 flex justify-center gap-6 border-t border-white/5 pt-8">
           <div className="flex items-center gap-2 text-[10px] text-gray-500 font-black uppercase tracking-widest">
              <ShieldCheck size={14} className="text-blue" /> نظام حماية مشفر
           </div>
        </div>
      </motion.div>
    </div>
  );
}
