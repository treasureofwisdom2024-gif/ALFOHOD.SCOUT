'use client';
import React from 'react';
import { useAppSelector } from '@/redux/store';
import { useRouter } from 'next/navigation';
import toast from 'react-hot-toast';
import { ShieldCheck } from 'lucide-react';
const CheckoutPage = () => {
  const cartItems = useAppSelector((state) => state.cartReducer.items);
  const subtotal = cartItems.reduce((acc, item) => acc + item.discountedPrice * item.quantity, 0);
  const router = useRouter();
  const handleSubmitOrder = (e: React.FormEvent) => {
    e.preventDefault();
    // محاكاة عملية معالجة الطلب
    const loadingToast = toast.loading("جاري تأكيد طلبك لدى الفهد...");
    setTimeout(() => {
      toast.dismiss(loadingToast);
      toast.success("تم تأكيد الطلب بنجاح! 🐆");
      // التحويل لصفحة النجاح
      router.push('/success');
    }, 2000);
  };
  if (cartItems.length === 0) {
    return (
      <div className="py-40 text-center">
        <h2 className="text-2xl font-bold mb-4">السلة فارغة، لا يوجد ما يمكن دفعه!</h2>
        <button onClick={() => router.push('/shop')} className="bg-blue text-white px-8 py-3 rounded-lg">العودة للمتجر</button>
      </div>
    );
  }
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-[1170px] mx-auto px-4">
        <div className="flex flex-col lg:flex-row-reverse gap-12">
          {/* ملخص الطلب */}
          <div className="lg:w-1/3 space-y-6">
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100" dir="rtl">
              <h3 className="text-xl font-bold mb-6 border-b pb-4 text-dark">فاتورتك</h3>
              <div className="space-y-4 mb-6">
                {cartItems.map((item) => (
                  <div key={item.id} className="flex justify-between text-sm">
                    <span className="text-gray-600 font-medium">{item.title} (x{item.quantity})</span>
                    <span className="font-bold text-dark"></span>
                  </div>
                ))}
                <div className="border-t pt-4 flex justify-between text-xl font-black">
                  <span className="text-dark">الإجمالي الكلي:</span>
                  <span className="text-blue"></span>
                </div>
              </div>
            </div>
            {/* سياسة الارتجاع */}
            <div className="bg-blue/5 p-6 rounded-2xl border border-blue/10 text-right" dir="rtl">
              <h4 className="flex items-center gap-2 text-blue font-bold mb-4">
                <ShieldCheck size={20} />
                سياسة الارتجاع (الفهد)
              </h4>
              <ul className="space-y-3 text-sm text-gray-700">
                <li className="flex items-start gap-2">
                  <span className="text-blue font-bold">•</span>
                  <span>الارتجاع متاح خلال **7 أيام** من الاستلام.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue font-bold">•</span>
                  <span>يجب أن يكون المنتج بـ **حالة المصنع** الأصلية.</span>
                </li>
                <li className="flex items-start gap-2 text-red-600 font-medium">
                  <span className="text-red-600 font-bold">•</span>
                  <span>لا يتم قبول المرتجع في حال **الاستخدام** أو التلف.</span>
                </li>
              </ul>
            </div>
          </div>
          {/* الفورم */}
          <div className="lg:w-2/3">
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 text-right" dir="rtl">
              <h2 className="text-2xl font-black mb-8 text-dark underline decoration-blue decoration-4 underline-offset-8">بيانات الشحن</h2>
              <form onSubmit={handleSubmitOrder} className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="flex flex-col gap-2">
                  <label className="font-bold text-dark text-sm">الاسم بالكامل</label>
                  <input type="text" required placeholder="فهد البرمجيات" className="w-full bg-gray-50 border border-gray-200 rounded-lg p-3 outline-none focus:border-blue transition-all text-sm" />
                </div>
                <div className="flex flex-col gap-2">
                  <label className="font-bold text-dark text-sm">رقم الهاتف</label>
                  <input type="tel" required placeholder="+20 123 456 789" className="w-full bg-gray-50 border border-gray-200 rounded-lg p-3 outline-none focus:border-blue transition-all text-sm" />
                </div>
                <div className="md:col-span-2 flex flex-col gap-2">
                  <label className="font-bold text-dark text-sm">عنوان التوصيل بالتفصيل</label>
                  <input type="text" required placeholder="المدينة، الحي، الشارع، رقم الشقة" className="w-full bg-gray-50 border border-gray-200 rounded-lg p-3 outline-none focus:border-blue transition-all text-sm" />
                </div>
                <div className="md:col-span-2 pt-4">
                   <p className="text-[10px] text-gray-500 mb-4 bg-gray-50 p-3 rounded border border-gray-100">
                     بإتمامك للطلب، أنت تؤكد موافقتك على شروط البيع والارتجاع (7 أيام بحالة المصنع).
                   </p>
                   <button type="submit" className="w-full bg-blue text-white py-4 rounded-xl font-bold text-lg hover:bg-black transition-all shadow-xl active:scale-95">
                     تأكيد وشحن الطلب الآن 🏎️
                   </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
export default CheckoutPage;
