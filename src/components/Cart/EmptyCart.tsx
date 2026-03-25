'use client'
import React from "react";
import Link from "next/link";
import { useCartModalContext } from "@/app/context/CartSidebarModalContext";
const EmptyCart = () => {
  const { closeCartModal } = useCartModalContext();
  return (
    <div className="text-center py-10">
      <div className="mx-auto pb-7.5">
        <svg
          className="mx-auto opacity-20"
          width="100"
          height="100"
          viewBox="0 0 100 100"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <circle cx="50" cy="50" r="50" fill="#22AD5C" fillOpacity="0.1" />
          <path
            d="M36 36L40 54H60L64 40H42"
            stroke="#1C274C"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="43" cy="60" r="2" fill="#1C274C" />
          <circle cx="57" cy="60" r="2" fill="#1C274C" />
        </svg>
      </div>
      <h3 className="text-heading-6 font-bold text-dark mb-2">”· ﬂ ›«—€… Õ«·Ì«</h3>
      <p className="text-body text-custom-sm mb-8">·„  ﬁ„ »≈÷«›… √Ì „” ·“„«  ﬂ‘›Ì… »⁄œ.</p>
      <Link
        onClick={() => closeCartModal()}
        href="/shop"
        className="inline-flex justify-center font-bold text-white bg-green py-3.5 px-10 rounded-lg ease-out duration-200 hover:bg-dark shadow-2"
      >
        «»œ√ «· ”Êﬁ «·¬‰ ??
      </Link>
    </div>
  );
};
export default EmptyCart;
