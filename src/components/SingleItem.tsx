"use client";
import React from "react";
import { useDispatch } from "react-redux";
import { AppDispatch } from "@/redux/store";
import { removeItemFromCart } from "@/redux/features/cart-slice";
import Image from "next/image";
interface SingleItemProps {
  item: any;
}
const SingleItem = ({ item }: SingleItemProps) => {
  const dispatch = useDispatch<AppDispatch>();
  const handleRemoveFromCart = () => {
    dispatch(removeItemFromCart(item.id));
  };
  return (
    <div className="flex items-center justify-between gap-4 py-3 border-b border-gray-50 last:border-0" dir="rtl">
      <div className="flex items-center gap-4 w-full">
        <div className="relative flex-shrink-0 flex items-center justify-center rounded-xl bg-gray-100 w-20 h-20 overflow-hidden border border-gray-200">
          <Image
            src={item.imgs?.thumbnails[0] || "/placeholder.png"}
            alt={item.title}
            fill
            className="object-contain p-2"
          />
        </div>
        <div className="flex flex-col gap-1">
          <h3 className="font-bold text-dark text-sm leading-tight transition-colors hover:text-green-600">
            <a href={/product/}> {item.title} </a>
          </h3>
          <div className="flex items-center gap-2">
            <span className="text-xs text-gray-500">السعر:</span>
            <span className="font-black text-green-600 text-sm">{item.discountedPrice} EGP</span>
          </div>
          {item.quantity > 1 && (
            <span className="text-xs text-gray-400">الكمية: {item.quantity}</span>
          )}
        </div>
      </div>
      <button 
        onClick={handleRemoveFromCart} 
        className="flex-shrink-0 flex items-center justify-center rounded-xl w-10 h-10 bg-gray-50 text-gray-400 hover:bg-red-50 hover:text-red-600 border border-transparent hover:border-red-100 transition-all"
        title="حذف من السلة"
      >        
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M3 6h18M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2" />
          <line x1="10" y1="11" x2="10" y2="17" />
          <line x1="14" y1="11" x2="14" y2="17" />
        </svg>
      </button>
    </div>
  );
};
export default SingleItem;
