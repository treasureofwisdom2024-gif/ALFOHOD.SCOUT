"use client";
import React from "react";
import Header from "@/components/Header";

export default function CheckoutPage() {
  return (
    <main className="min-h-screen bg-gray-50 pt-32 px-8 text-center">
      <Header />
      <div className="max-w-md mx-auto bg-white p-10 rounded-[40px] shadow-xl">
        <div className="text-6xl mb-6">📝</div>
        <h1 className="text-2xl font-black mb-4">تأكيد الطلب</h1>
        <input
          type="text"
          placeholder="الاسم بالكامل"
          className="w-full p-4 border rounded-2xl mb-4"
        />
        <input
          type="tel"
          placeholder="رقم الموبايل (واتساب)"
          className="w-full p-4 border rounded-2xl mb-6"
        />
        <button
          onClick={() => alert("تم استلام طلبك! سيتواصل معك قائد المجموعة")}
          className="w-full bg-[#280948] text-white py-4 rounded-2xl font-bold"
        >
          إرسال الطلب للقيادة
        </button>
      </div>
    </main>
  );
}
