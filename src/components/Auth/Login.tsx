'use client';
import React from "react";
import Link from "next/link";
import { Chrome, Facebook, Mail, Lock, ArrowRight, ShieldCheck } from "lucide-react";
const Login = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4 py-12" dir="rtl">
      <div className="max-w-[450px] w-full bg-white rounded-[40px] p-8 md:p-10 shadow-2xl shadow-blue/5 border border-gray-100 relative overflow-hidden">
        {/* شعار البراند في الخلفية */}
        <div className="absolute -top-10 -left-10 text-gray-50 font-black text-8xl select-none -z-0 opacity-50">
          ALF
        </div>
        <div className="relative z-10">
          <div className="text-center mb-10">
            <h1 className="text-3xl font-black text-dark mb-2">مرحباً بك في <span className="text-blue">الفهد</span> 🐆</h1>
            <p className="text-gray-400 font-bold text-sm">سجل دخولك لتجربة تسوق أسرع وأذكى</p>
          </div>
          {/* أزرار الدخول السريع - قمة السهولة */}
          <div className="space-y-4 mb-8">
            <button className="w-full flex items-center justify-center gap-3 bg-white border-2 border-gray-100 py-4 rounded-2xl font-black text-dark hover:bg-gray-50 hover:border-blue/30 transition-all active:scale-95 shadow-sm">
              <img src="https://www.svgrepo.com/show/475656/google-color.svg" className="w-6 h-6" alt="Google" />
              الدخول بواسطة جوجل
            </button>
            <button className="w-full flex items-center justify-center gap-3 bg-[#1877F2] text-white py-4 rounded-2xl font-black hover:opacity-90 transition-all active:scale-95 shadow-lg shadow-blue/20">
              <Facebook size={22} fill="white" />
              الدخول بواسطة فيسبوك
            </button>
          </div>
          <div className="relative flex items-center justify-center mb-8">
            <div className="border-t border-gray-100 w-full"></div>
            <span className="bg-white px-4 text-xs font-bold text-gray-400 uppercase tracking-widest absolute">أو عبر الإيميل</span>
          </div>
          {/* فورم الدخول التقليدي (للي يحبه) */}
          <form className="space-y-5">
            <div className="space-y-2">
              <label className="text-xs font-black text-dark pr-2 uppercase">البريد الإلكتروني</label>
              <div className="relative">
                <input type="email" className="w-full bg-gray-50 border-2 border-transparent rounded-2xl py-4 pr-12 pl-4 outline-none focus:border-blue focus:bg-white transition-all font-bold text-sm" placeholder="mail@example.com" />
                <Mail className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-300" size={20} />
              </div>
            </div>
            <div className="space-y-2">
              <div className="flex justify-between items-center px-2">
                <label className="text-xs font-black text-dark uppercase">كلمة المرور</label>
                <Link href="/forgot-password" size={18} className="text-[10px] font-black text-blue hover:underline">نسيت الكلمة؟</Link>
              </div>
              <div className="relative">
                <input type="password" className="w-full bg-gray-50 border-2 border-transparent rounded-2xl py-4 pr-12 pl-4 outline-none focus:border-blue focus:bg-white transition-all font-bold text-sm" placeholder="••••••••" />
                <Lock className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-300" size={20} />
              </div>
            </div>
            <button className="w-full bg-dark text-white py-4 rounded-2xl font-black text-lg hover:bg-blue transition-all shadow-xl shadow-dark/10 active:scale-95 flex items-center justify-center gap-2">
              تسجيل الدخول
              <ArrowRight size={20} />
            </button>
          </form>
          <p className="text-center mt-8 text-sm font-bold text-gray-500">
            ليس لديك حساب؟ 
            <Link href="/register" className="text-blue mr-1 hover:underline">أنشئ حسابك الآن</Link>
          </p>
          <div className="mt-8 pt-6 border-t border-gray-50 flex items-center justify-center gap-2 text-gray-300">
            <ShieldCheck size={16} />
            <span className="text-[10px] font-bold">اتصال آمن ومشفر بالكامل</span>
          </div>
        </div>
      </div>
    </div>
  );
};
export default Login;
