"use client";

import { useTranslations } from "next-intl";
import { ShoppingCart, Tag, Star, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState } from "react";

export default function StorePage() {
  const t = useTranslations("Navigation");

  const products = [
    {
      id: 1,
      name: "Official Scout Uniform",
      category: "Apparel",
      price: 45.0,
      image: "👕", // سنضع أيقونات مؤقتاً أو روابط صور لاحقاً
      rating: 5,
    },
    {
      id: 2,
      name: "Camping Tent (2 Persons)",
      category: "Gear",
      price: 120.0,
      image: "⛺",
      rating: 4,
    },
    {
      id: 3,
      name: "Scout Leather Belt",
      category: "Accessories",
      price: 15.0,
      image: "🎗️",
      rating: 5,
    },
    {
      id: 4,
      name: "Stainless Steel Canteen",
      category: "Gear",
      price: 22.0,
      image: "🍶",
      rating: 4,
    },
  ];

  return (
    <div className="min-h-screen bg-white pt-32 pb-20 dark:bg-slate-950">
      <div className="container mx-auto px-6">
        {/* Title Section */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div className="text-left">
            <h1 className="text-4xl font-black text-slate-900 dark:text-white uppercase mb-2">
              Scout Store
            </h1>
            <p className="text-slate-500">
              Get your professional scouting gear today.
            </p>
          </div>
          <div className="flex gap-2">
            <span className="px-4 py-2 bg-slate-100 rounded-full text-xs font-bold text-slate-600 cursor-pointer hover:bg-[#612d87] hover:text-white transition-all">
              All
            </span>
            <span className="px-4 py-2 bg-slate-100 rounded-full text-xs font-bold text-slate-600 cursor-pointer hover:bg-[#612d87] hover:text-white transition-all">
              Gear
            </span>
            <span className="px-4 py-2 bg-slate-100 rounded-full text-xs font-bold text-slate-600 cursor-pointer hover:bg-[#612d87] hover:text-white transition-all">
              Uniform
            </span>
          </div>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.map((product) => (
            <div
              key={product.id}
              className="group relative bg-slate-50 dark:bg-slate-900 rounded-[2.5rem] p-4 transition-all duration-500 hover:shadow-2xl hover:-translate-y-2 border border-transparent hover:border-slate-100"
            >
              {/* Product Visual */}
              <div className="aspect-square bg-white dark:bg-slate-800 rounded-[2rem] flex items-center justify-center text-6xl shadow-inner group-hover:scale-95 transition-transform duration-500">
                {product.image}
              </div>

              {/* Details */}
              <div className="mt-6 px-2 pb-2 text-left">
                <div className="flex justify-between items-center mb-1">
                  <span className="text-[10px] font-black uppercase text-[#612d87] tracking-tighter">
                    {product.category}
                  </span>
                  <div className="flex items-center gap-1">
                    <Star
                      size={10}
                      className="fill-yellow-400 text-yellow-400"
                    />
                    <span className="text-[10px] font-bold">
                      {product.rating}.0
                    </span>
                  </div>
                </div>

                <h3 className="text-lg font-bold text-slate-800 dark:text-slate-100 mb-4 truncate italic">
                  {product.name}
                </h3>

                <div className="flex items-center justify-between">
                  <span className="text-xl font-black text-slate-900 dark:text-white">
                    ${product.price.toFixed(2)}
                  </span>
                  <Button
                    size="icon"
                    className="rounded-2xl bg-[#ffcc00] hover:bg-[#612d87] hover:text-white text-[#612d87] transition-all duration-300"
                  >
                    <ShoppingCart size={20} />
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Banner */}
        <div className="mt-20 p-10 bg-[#612d87] rounded-[3rem] text-white flex flex-col md:flex-row items-center justify-between gap-8 overflow-hidden relative">
          <div className="relative z-10 text-left">
            <h2 className="text-3xl font-black mb-2">
              Special Group Discount!
            </h2>
            <p className="opacity-80">
              Get 20% off for all group orders over 10 items.
            </p>
          </div>
          <Button className="relative z-10 bg-white text-[#612d87] hover:bg-[#ffcc00] rounded-2xl px-8 py-6 font-black text-lg gap-3 transition-all">
            Contact for Bulk <ArrowRight size={20} />
          </Button>
          {/* Decorative Circle */}
          <div className="absolute -right-20 -bottom-20 w-64 h-64 bg-white/10 rounded-full blur-3xl"></div>
        </div>
      </div>
    </div>
  );
}
