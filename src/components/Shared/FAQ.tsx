'use client';
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, HelpCircle, ShieldCheck, Download, CreditCard } from "lucide-react";
const faqs = [
  {
    question: "كيف أحصل على الكتاب بعد الشراء؟",
    answer: "بمجرد إتمام عملية الدفع بنجاح، سيظهر لك رابط التحميل فوراً، كما يمكنك الوصول لكتبك دائماً من خلال صفحة 'مكتبتي' في حسابك.",
    icon: <Download className="text-blue" size={20} />
  },
  {
    question: "هل عملية الدفع آمنة في متجر الفهد؟",
    answer: "نعم، نحن نستخدم تشفير 256-bit ومعالجات دفع عالمية (Visa, Mastercard). بيانات بطاقتك لا تُخزن أبداً في سيرفراتنا.",
    icon: <ShieldCheck className="text-blue" size={20} />
  },
  {
    question: "هل يمكنني قراءة الكتاب من الجوال؟",
    answer: "بالتأكيد! جميع كتبنا بصيغة PDF تفاعلية متوافقة مع جميع الأجهزة (آيفون، أندرويد، آيباد، ولاب توب).",
    icon: <CreditCard className="text-blue" size={20} />
  }
];
const FAQ = () => {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  return (
    <div className="max-w-4xl mx-auto py-24 px-6" dir="rtl">
      <div className="text-center mb-16">
        <h2 className="text-4xl font-black text-dark mb-4 flex items-center justify-center gap-3">
          <HelpCircle size={36} className="text-blue" /> الأسئلة الشائعة 🐆
        </h2>
        <p className="text-gray-400 font-bold italic">كل ما تحتاج معرفته قبل البدء في رحلتك</p>
      </div>
      <div className="space-y-4">
        {faqs.map((faq, index) => (
          <div key={index} className="border border-gray-100 rounded-[30px] overflow-hidden bg-white shadow-sm hover:shadow-md transition-shadow">
            <button
              onClick={() => setActiveIndex(activeIndex === index ? null : index)}
              className="w-full p-8 flex items-center justify-between text-right"
            >
              <div className="flex items-center gap-4">
                <div className="p-3 bg-blue/5 rounded-2xl">{faq.icon}</div>
                <span className="font-black text-dark text-lg">{faq.question}</span>
              </div>
              <motion.div
                animate={{ rotate: activeIndex === index ? 180 : 0 }}
                className="text-gray-300"
              >
                <ChevronDown />
              </motion.div>
            </button>
            <AnimatePresence>
              {activeIndex === index && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3, ease: "easeInOut" }}
                >
                  <div className="px-20 pb-8 text-gray-500 font-bold leading-relaxed">
                    {faq.answer}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ))}
      </div>
    </div>
  );
};
export default FAQ;
