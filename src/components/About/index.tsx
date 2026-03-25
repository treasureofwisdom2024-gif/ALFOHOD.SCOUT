'use client';
import React from "react";
import { ShieldCheck, Zap, Globe, Users } from "lucide-react";
const AboutUs = () => {
  return (
    <div className="bg-white" dir="rtl">
      {/* 1. قسم البطل (Hero Section) */}
      <section className="relative py-24 bg-dark overflow-hidden">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-blue/10 skew-x-12 transform translate-x-32"></div>
        <div className="max-w-[1170px] mx-auto px-4 relative z-10 text-center">
          <h1 className="text-4xl md:text-6xl font-black text-white mb-6">
            قصة <span className="text-blue text-shadow-glow">الفهد</span> 🐆
          </h1>
          <p className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto font-bold leading-relaxed">
            نحن لا نبيع مجرد منتجات، نحن نقدم أسلوب حياة يجمع بين القوة، السرعة، والأناقة العصرية.
          </p>
        </div>
      </section>
      {/* 2. قيمنا الجوهرية (Core Values) */}
      <section className="py-20 max-w-[1170px] mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
          <div className="group">
            <div className="w-16 h-16 bg-blue/5 rounded-3xl flex items-center justify-center text-blue mx-auto mb-6 group-hover:bg-blue group-hover:text-white transition-all duration-300 rotate-3 group-hover:rotate-0">
              <Zap size={32} />
            </div>
            <h3 className="text-xl font-black text-dark mb-4">السرعة الفائقة</h3>
            <p className="text-gray-500 font-medium leading-relaxed">
              من تصفح الموقع وحتى وصول الشحنة لباب منزلك، السرعة هي دافعنا الأول تماماً كالفهد.
            </p>
          </div>
          <div className="group">
            <div className="w-16 h-16 bg-blue/5 rounded-3xl flex items-center justify-center text-blue mx-auto mb-6 group-hover:bg-blue group-hover:text-white transition-all duration-300 -rotate-3 group-hover:rotate-0">
              <ShieldCheck size={32} />
            </div>
            <h3 className="text-xl font-black text-dark mb-4">جودة لا تُقهر</h3>
            <p className="text-gray-500 font-medium leading-relaxed">
              كل منتج يحمل شعارنا تم اختباره بعناية لضمان أقصى درجات التحمل والأداء.
            </p>
          </div>
          <div className="group">
            <div className="w-16 h-16 bg-blue/5 rounded-3xl flex items-center justify-center text-blue mx-auto mb-6 group-hover:bg-blue group-hover:text-white transition-all duration-300 rotate-6 group-hover:rotate-0">
              <Users size={32} />
            </div>
            <h3 className="text-xl font-black text-dark mb-4">مجتمع الفهد</h3>
            <p className="text-gray-500 font-medium leading-relaxed">
              أكثر من 50,000 عميل يثقون في منتجاتنا، ونحن نعتبر كل عميل جزءاً من عائلتنا الكبيرة.
            </p>
          </div>
        </div>
      </section>
      {/* 3. رؤيتنا (Vision Section) */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-[1170px] mx-auto px-4 flex flex-col md:flex-row items-center gap-16">
          <div className="flex-1">
            <div className="inline-block px-4 py-2 bg-blue/10 text-blue rounded-full font-black text-xs mb-4 uppercase tracking-widest">رؤيتنا 2026</div>
            <h2 className="text-3xl md:text-5xl font-black text-dark mb-6 leading-tight">
              أن نكون الوجهة الأولى <br /> لكل من يبحث عن التميز.
            </h2>
            <p className="text-gray-600 font-bold text-lg mb-8 leading-relaxed">
              بدأت رحلتنا في عام 2024 بفكرة بسيطة: توفير منتجات ذكية تغير حياة الناس للأفضل. اليوم، نحن ننمو لنصبح الرائدين في السوق المحلي والدولي.
            </p>
            <div className="flex gap-8">
              <div>
                <div className="text-3xl font-black text-blue">100%</div>
                <div className="text-sm text-gray-400 font-bold">رضاء العملاء</div>
              </div>
              <div className="border-r-2 border-gray-200"></div>
              <div>
                <div className="text-3xl font-black text-blue">24/7</div>
                <div className="text-sm text-gray-400 font-bold">دعم فني</div>
              </div>
            </div>
          </div>
          <div className="flex-1 relative">
            <div className="aspect-square bg-dark rounded-[60px] relative overflow-hidden shadow-2xl rotate-3">
               <div className="absolute inset-0 bg-blue/20 flex items-center justify-center font-black text-white text-9xl opacity-20 select-none">ALFOHOD</div>
               <img src="/images/about-hero.jpg" alt="About Alfohod" className="w-full h-full object-cover" />
            </div>
            {/* زخرفة هندسية */}
            <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-blue rounded-full mix-blend-multiply opacity-20 animate-bounce"></div>
          </div>
        </div>
      </section>
    </div>
  );
};
export default AboutUs;
