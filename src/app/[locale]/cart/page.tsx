"use client";
import React from "react";
import { useCart } from "@/context/CartContext";
import Header from "@/components/Header";

export default function CartPage() {
  const { cart, removeItem, cartTotal } = useCart();
  return (
    <main className="min-h-screen bg-gray-50 pt-32 px-8">
      <Header />
      <div className="max-w-4xl mx-auto bg-white p-8 rounded-[32px] shadow-sm">
        <h1 className="text-3xl font-black mb-8 text-[#280948]">
          سلة المشتريات 🛒
        </h1>
        {cart.length === 0 ? (
          <p>السلة فارغة حالياً..</p>
        ) : (
          <>
            {cart.map((item: any) => (
              <div
                key={item.id}
                className="flex justify-between items-center border-b py-4"
              >
                <div>
                  <h3 className="font-bold">{item.name}</h3>
                  <p className="text-sm text-gray-400">الكمية: {item.qty}</p>
                </div>
                <div className="flex items-center gap-4">
                  <span className="font-bold">{item.price}</span>
                  <button
                    onClick={() => removeItem(item.id)}
                    className="text-red-500 text-sm"
                  >
                    حذف
                  </button>
                </div>
              </div>
            ))}
            <div className="mt-8 text-left font-black text-2xl text-[#280948]">
              الإجمالي: {cartTotal} EGP
            </div>
            <a
              href="./checkout"
              className="block text-center mt-6 bg-[#00A79D] text-white py-4 rounded-2xl font-bold"
            >
              إتمام الطلب
            </a>
          </>
        )}
      </div>
    </main>
  );
}
