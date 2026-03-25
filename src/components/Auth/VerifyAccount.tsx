'use client';
import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { ShieldCheck, RefreshCcw, ArrowRight } from "lucide-react";
const VerifyAccount = () => {
  const router = useRouter();
  const [otp, setOtp] = useState(['', '', '', '']);
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  useEffect(() => {
    // جلب الإيميل من الجلسة
    const savedEmail = sessionStorage.getItem("userEmail");
    if (savedEmail) setEmail(savedEmail);
  }, []);
  const handleChange = (element: any, index: number) => {
    if (isNaN(element.value)) return false;
    const newOtp = [...otp.map((d, idx) => (idx === index ? element.value : d))];
    setOtp(newOtp);
    if (element.nextSibling && element.value) {
      element.nextSibling.focus();
    }
  };
  const handleVerify = () => {
    setLoading(true);
    const enteredOTP = otp.join("");
    const sentOTP = sessionStorage.getItem("sentOTP");
    if (enteredOTP === sentOTP) {
      // نجاح!
      alert("تم التحقق بنجاح! أهلاً بك في عائلة الفهد 🐆");
      sessionStorage.removeItem("sentOTP"); // تنظيف
      router.push("/shop"); // الانتقال للمتجر
    } else {
      alert("الكود غير صحيح، تأكد من الإيميل وحاول مرة أخرى.");
      setLoading(false);
    }
  };
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4" dir="rtl">
      <div className="max-w-[450px] w-full bg-white rounded-[40px] p-8 md:p-12 shadow-2xl shadow-blue/5 border border-gray-100 text-center">
        <div className="w-20 h-20 bg-blue/10 text-blue rounded-3xl flex items-center justify-center mx-auto mb-8 animate-bounce">
          <ShieldCheck size={40} />
        </div>
        <h1 className="text-3xl font-black text-dark mb-3">تحقق من حسابك</h1>
        <p className="text-gray-500 font-bold mb-10 text-sm">أرسلنا الكود إلى: <br /><span className="text-blue">{email}</span></p>
        <div className="flex justify-center gap-4 mb-10" dir="ltr">
          {otp.map((data, index) => (
            <input
              key={index}
              type="text"
              maxLength={1}
              className="w-14 h-16 border-2 border-gray-100 rounded-2xl text-center text-2xl font-black text-blue focus:border-blue focus:bg-blue/5 outline-none transition-all"
              value={data}
              onChange={(e) => handleChange(e.target, index)}
            />
          ))}
        </div>
        <button 
          onClick={handleVerify}
          disabled={loading}
          className="w-full bg-dark text-white py-4 rounded-2xl font-black text-lg hover:bg-blue transition-all active:scale-95 mb-6"
        >
          {loading ? "جاري التحقق..." : "تأكيد الرمز"}
        </button>
      </div>
    </div>
  );
};
export default VerifyAccount;
