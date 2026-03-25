'use client';
import React, { useState } from "react";
import { CreditCard, Lock, ShieldCheck, ChevronRight, CheckCircle2 } from "lucide-react";
const Checkout = () => {
  const [step, setStep] = useState(1); // 1: الدفع, 2: نجاح العملية
  return (
    <div className="min-h-screen bg-[#F8FAFC] flex items-center justify-center p-6" dir="rtl">
      <div className="max-w-[1000px] w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
        {/* القسم الأيمن: نموذج الدفع */}
        <div className={`bg-white rounded-[40px] p-8 md:p-12 shadow-2xl shadow-blue/5 border border-gray-100 transition-all duration-700 ${step === 2 ? 'opacity-0 scale-95 pointer-events-none hidden' : 'opacity-100'}`}>
          <div className="mb-10">
            <h2 className="text-3xl font-black text-dark mb-2 flex items-center gap-3">
              <CreditCard className="text-blue" /> إتمام الشراء
            </h2>
            <p className="text-gray-400 font-bold">بوابة دفع مشفرة وآمنة 100%</p>
          </div>
          <form className="space-y-6" onSubmit={(e) => { e.preventDefault(); setStep(2); }}>
            <div className="space-y-2">
              <label className="text-xs font-black text-gray-400 uppercase pr-2">الاسم المطبوع على البطاقة</label>
              <input type="text" required className="w-full bg-gray-50 border-2 border-transparent rounded-2xl py-4 px-6 outline-none focus:border-blue focus:bg-white transition-all font-bold" placeholder="MOHAMMED AL-FAHAD" />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-black text-gray-400 uppercase pr-2">رقم البطاقة</label>
              <div className="relative">
                <input type="text" required maxLength={16} className="w-full bg-gray-50 border-2 border-transparent rounded-2xl py-4 px-6 outline-none focus:border-blue focus:bg-white transition-all font-black tracking-[3px]" placeholder="**** **** **** ****" />
                <img src="https://upload.wikimedia.org/wikipedia/commons/5/5e/Visa_Inc._logo.svg" className="absolute left-6 top-1/2 -translate-y-1/2 w-12 opacity-50" alt="visa" />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-xs font-black text-gray-400 uppercase pr-2">تاريخ الانتهاء</label>
                <input type="text" required placeholder="MM/YY" className="w-full bg-gray-50 border-2 border-transparent rounded-2xl py-4 px-6 outline-none focus:border-blue transition-all font-black text-center" />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-black text-gray-400 uppercase pr-2">رمز التحقق (CVV)</label>
                <input type="password" required maxLength={3} placeholder="***" className="w-full bg-gray-50 border-2 border-transparent rounded-2xl py-4 px-6 outline-none focus:border-blue transition-all font-black text-center" />
              </div>
            </div>
            <button type="submit" className="w-full bg-blue text-white py-5 rounded-2xl font-black text-xl hover:bg-dark transition-all shadow-xl shadow-blue/20 mt-8 flex items-center justify-center gap-3 active:scale-95">
              تأكيد ودفع 124.00 ر.س
            </button>
            <div className="flex justify-center items-center gap-6 mt-6 opacity-30 grayscale">
               <img src="https://upload.wikimedia.org/wikipedia/commons/b/b5/PayPal.svg" className="h-6" alt="paypal" />
               <img src="https://upload.wikimedia.org/wikipedia/commons/2/2a/Mastercard-logo.svg" className="h-8" alt="mastercard" />
            </div>
          </form>
        </div>
        {/* القسم الأيسر: ملخص الطلب + رسالة النجاح */}
        <div className="flex flex-col gap-6">
          {step === 1 ? (
            <div className="bg-dark text-white rounded-[40px] p-10 shadow-2xl relative overflow-hidden">
              <div className="absolute top-[-50px] left-[-50px] w-40 h-40 bg-blue/20 rounded-full blur-[80px]"></div>
              <h3 className="text-2xl font-black mb-8 border-b border-white/10 pb-4">ملخص الكتب 📚</h3>
              <div className="space-y-4 mb-10">
                <div className="flex justify-between font-bold text-gray-400">
                  <span>أسرار الفهد في التجارة</span>
                  <span className="text-white">49 ر.س</span>
                </div>
                <div className="flex justify-between font-bold text-gray-400">
                  <span>عصر الذكاء الرقمي</span>
                  <span className="text-white">75 ر.س</span>
                </div>
              </div>
              <div className="flex justify-between items-center bg-white/5 p-6 rounded-3xl border border-white/10">
                <span className="font-black text-gray-300">الإجمالي الكلي</span>
                <span className="text-3xl font-black text-blue">124.00 <small className="text-sm uppercase">Sar</small></span>
              </div>
              <div className="mt-8 flex items-center gap-3 text-blue/60 text-xs font-bold">
                <ShieldCheck size={20} /> بياناتك محمية بتشفير عسكري لن نطلع عليها أبداً.
              </div>
            </div>
          ) : (
            <div className="bg-white rounded-[40px] p-12 text-center shadow-2xl shadow-green-500/5 border border-green-100 animate-in zoom-in duration-500">
              <div className="w-24 h-24 bg-green-100 text-green-500 rounded-full flex items-center justify-center mx-auto mb-8">
                <CheckCircle2 size={60} />
              </div>
              <h2 className="text-4xl font-black text-dark mb-4 text-green-600">تمت العملية بنجاح!</h2>
              <p className="text-gray-500 font-bold mb-10">شكراً لثقتك في مكتبة الفهد. الكتب الآن متاحة في مكتبتك الخاصة.</p>
              <button className="w-full bg-dark text-white py-5 rounded-2xl font-black text-xl hover:bg-blue transition-all flex items-center justify-center gap-3">
                اذهب إلى مكتبتي <ChevronRight size={20} />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
export default Checkout;
