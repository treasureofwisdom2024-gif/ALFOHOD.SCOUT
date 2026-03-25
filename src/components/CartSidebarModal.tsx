"use client";
import React, { useEffect } from "react";
import { useCartModalContext } from "@/app/context/CartSidebarModalContext";
import { removeItemFromCart, selectTotalPrice } from "@/redux/features/cart-slice";
import { useAppSelector, useAppDispatch } from "@/redux/store";
import SingleItem from "./SingleItem";
import Link from "next/link";
import EmptyCart from "./EmptyCart";
const CartSidebarModal = () => {
  const { isCartModalOpen, closeCartModal } = useCartModalContext();
  const dispatch = useAppDispatch();
  const cartItems = useAppSelector((state) => state.cartReducer.items);
  const totalPrice = useAppSelector(selectTotalPrice);
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      const target = event.target as HTMLElement;
      if (!target.closest(".modal-content")) {
        closeCartModal();
      }
    }
    if (isCartModalOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isCartModalOpen, closeCartModal]);
  return (
    <div
      dir="rtl"
      className={ixed top-0 right-0 z-[99999] overflow-y-auto no-scrollbar w-full h-screen bg-black/70 transition-transform duration-300 }
    >
      <div className="flex items-center justify-start h-full">
        <div className="w-full max-w-[450px] h-full shadow-2xl bg-white relative modal-content flex flex-col">
          <div className="flex items-center justify-between p-6 border-b border-gray-100 bg-white sticky top-0 z-10">
            <h2 className="font-bold text-dark text-xl sm:text-2xl flex items-center gap-2">
              سلة المشتريات 🐅
            </h2>
            <button onClick={closeCartModal} className="p-2 rounded-full hover:bg-gray-100 transition-colors">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 6L6 18M6 6l12 12" /></svg>
            </button>
          </div>
          <div className="flex-grow overflow-y-auto p-6 no-scrollbar">
            <div className="flex flex-col gap-6">
              {cartItems.length > 0 ? (
                cartItems.map((item, key) => (
                  <SingleItem key={key} item={item} removeItemFromCart={removeItemFromCart} />
                ))
              ) : (
                <EmptyCart />
              )}
            </div>
          </div>
          <div className="p-6 border-t border-gray-100 bg-gray-50 sticky bottom-0">
            <div className="flex items-center justify-between mb-6">
              <p className="font-bold text-lg text-dark">الإجمالي:</p>
              <p className="font-black text-2xl text-green-600">{totalPrice} EGP</p>
            </div>
            <div className="flex flex-col gap-3">
              <Link onClick={closeCartModal} href="/checkout" className="w-full flex justify-center items-center font-bold text-white bg-green-600 py-4 rounded-xl hover:bg-black transition-all shadow-lg shadow-green-600/20">
                إتمام الطلب الآن 🛒
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
export default CartSidebarModal;
