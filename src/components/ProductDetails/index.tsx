'use client'
import React, { useState, useEffect } from "react";
import { useDispatch } from "react-redux";
import { addToCart } from "@/redux/slices/cartSlice";
import { toast } from "react-hot-toast";
const ProductDetails = ({ product }: any) => {
  const [selectedVariant, setSelectedVariant] = useState(product.variants?.[0] || {});
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });
  const dispatch = useDispatch();
  // Õ”«» «·⁄œ «· ‰«“·Ì »‰«¡ ⁄·Ï  «—ÌŒﬂ
  useEffect(() => {
    if (!product.offerEndDate) return;
    const timer = setInterval(() => {
      const target = new Date(product.offerEndDate).getTime();
      const now = new Date().getTime();
      const difference = target - now;
      if (difference <= 0) {
        clearInterval(timer);
      } else {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((difference / 1000 / 60) % 60),
          seconds: Math.floor((difference / 1000) % 60),
        });
      }
    }, 1000);
    return () => clearInterval(timer);
  }, [product.offerEndDate]);
  const hasDiscount = product.discountPrice && product.discountPrice < product.price;
  return (
    <div className="max-w-[1200px] mx-auto px-4 py-10" dir="rtl">
      <div className="flex flex-col lg:flex-row gap-10">
        {/* ﬁ”„ «·’Ê—… */}
        <div className="lg:w-1/2 relative">
          <div className="border border-gray-200 rounded-lg overflow-hidden bg-white relative">
            <img src={selectedVariant.image || product.imageUrl} className="w-full h-auto" />
            {/* »«œÃ «·Œ’„ - ÌŸÂ— ›ﬁÿ ·Ê Ê÷⁄  ”⁄— Œ’„ */}
            {hasDiscount && (
              <div className="absolute top-4 right-4 bg-red-600 text-white px-4 py-2 rounded-full font-bold animate-pulse shadow-lg">
                Ê›— {product.price - product.discountPrice} EGP ??
              </div>
            )}
          </div>
        </div>
        {/* ﬁ”„ «·»Ì«‰«  Ê«·⁄œ«œ */}
        <div className="lg:w-1/2 space-y-6 text-right">
          <h1 className="text-3xl font-bold text-dark">{product.name}</h1>
          <div className="flex items-center gap-4">
            {hasDiscount ? (
              <>
                <span className="text-3xl font-black text-red-600">{product.discountPrice} EGP</span>
                <span className="text-xl text-gray-400 line-through">{product.price} EGP</span>
              </>
            ) : (
              <span className="text-3xl font-black text-green">{product.price} EGP</span>
            )}
          </div>
          {/* «·⁄œ«œ «· ‰«“·Ì - ÌŸÂ— ›ﬁÿ ·Ê ›⁄· Â */}
          {product.showTimer && product.offerEndDate && (
            <div className="bg-dark text-white p-4 rounded-xl shadow-inner">
              <p className="text-center text-sm mb-3 font-bold text-green">Ì‰ ÂÌ «·⁄—÷ «·Œ«’ Œ·«·:</p>
              <div className="flex justify-center gap-4 text-center">
                <div className="bg-white/10 p-2 rounded min-w-[60px]">
                  <span className="text-2xl font-bold block">{timeLeft.days}</span>
                  <span className="text-[10px]">ÌÊ„</span>
                </div>
                <div className="bg-white/10 p-2 rounded min-w-[60px]">
                  <span className="text-2xl font-bold block">{timeLeft.hours}</span>
                  <span className="text-[10px]">”«⁄…</span>
                </div>
                <div className="bg-white/10 p-2 rounded min-w-[60px]">
                  <span className="text-2xl font-bold block">{timeLeft.minutes}</span>
                  <span className="text-[10px]">œﬁÌﬁ…</span>
                </div>
                <div className="bg-white/10 p-2 rounded min-w-[60px]">
                  <span className="text-2xl font-bold block">{timeLeft.seconds}</span>
                  <span className="text-[10px]">À«‰Ì…</span>
                </div>
              </div>
            </div>
          )}
          <div className="space-y-2 border-t pt-4">
             <p className="font-bold text-dark text-sm">»·œ «·’‰⁄: <span className="text-gray-600 font-normal">{product.madeIn}</span></p>
             <p className="font-bold text-dark text-sm">«·„ﬁ«”: <span className="text-gray-600 font-normal">{selectedVariant.size}</span></p>
             <p className="font-bold text-dark text-sm">«· ›«’Ì·: <span className="text-gray-600 font-normal leading-relaxed">{product.description}</span></p>
          </div>
          <button className="w-full bg-green text-white py-4 rounded-lg font-bold text-xl hover:bg-dark transition-all">
             √ﬂÌœ «·ÿ·» ??
          </button>
        </div>
      </div>
    </div>
  );
};
export default ProductDetails;
