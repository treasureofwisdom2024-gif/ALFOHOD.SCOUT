'use client';
import React from 'react';
import Link from 'next/link';
import { CheckCircle2, Package, Truck, ShieldCheck } from 'lucide-react';
const SuccessPage = () => {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-[800px] mx-auto px-4 text-center">
        {/* أيقونة النجاح المتحركة */}
        <div className="flex justify-center mb-8">
          <div className="bg-green-100 p-6 rounded-full animate-bounce">
            <CheckCircle2 size={80} className="text-green-600" />
          </div>
        </div>
        <h1 className="text-4xl font-black text-dark mb-4" dir="rtl">شكراً لثقتك في الفهد! 🐆</h1>
        <p className="text-gray-600 text-lg mb-10" dir="rtl">
          تم استلام طلبك بنجاح وجاري تجهيزه الآن. ستصلك رسالة تأكيد على بريدك الإلكتروني قريباً.
        </p>
        {/* تفاصيل ما بعد الطلب */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12" dir="rtl">
          <div className="p-6 bg-gray-50 rounded-2xl border border-gray-100">
            <Package className="mx-auto text-blue mb-3" />
            <h4 className="font-bold mb-1">تجهيز الطلب</h4>
            <p className="text-xs text-gray-500">خلال 24-48 ساعة</p>
          </div>
          <div className="p-6 bg-gray-50 rounded-2xl border border-gray-100">
            <Truck className="mx-auto text-blue mb-3" />
            <h4 className="font-bold mb-1">شحن سريع</h4>
            <p className="text-xs text-gray-500">توصيل لباب المنزل</p>
          </div>
          <div className="p-6 bg-blue/5 rounded-2xl border border-blue/10">
            <ShieldCheck className="mx-auto text-blue mb-3" />
            <h4 className="font-bold mb-1">سياسة الارتجاع</h4>
            <p className="text-xs text-gray-700">7 أيام بحالة المصنع</p>
          </div>
        </div>
        {/* رسالة تأكيدية على شروط الارتجاع */}
        <div className="bg-yellow-50 border border-yellow-100 p-4 rounded-xl mb-10 text-right" dir="rtl">
          <p className="text-sm text-yellow-800 leading-relaxed">
            <strong>ملاحظة هامة:</strong> يمكنك معاينة المنتج عند الاستلام، والارتجاع متاح لمدة 7 أيام بشرط عدم استخدام المنتج والحفاظ عليه في تغليف المصنع الأصلي.
          </p>
        </div>
        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <Link href="/shop" className="bg-blue text-white px-10 py-4 rounded-xl font-bold hover:bg-black transition-all shadow-lg active:scale-95">
            العودة للتسوق
          </Link>
          <Link href="/" className="bg-gray-100 text-dark px-10 py-4 rounded-xl font-bold hover:bg-gray-200 transition-all">
            الصفحة الرئيسية
          </Link>
        </div>
      </div>
    </section>
  );
};
export default SuccessPage;
