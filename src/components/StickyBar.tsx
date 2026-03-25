"use client";
import React from "react";
import Link from "next/link";
import {
  HomeIcon,
  ShoppingBagIcon,
  BookOpenIcon,
  UserIcon,
} from "@heroicons/react/24/outline";

export default function StickyBar() {
  return (
    <div className="md:hidden fixed bottom-6 left-6 right-6 z-50">
      <div className="bg-obsidian/80 backdrop-blur-xl border border-white/10 rounded-3xl p-4 shadow-2xl flex justify-around items-center">
        <Link href="/ar" className="flex flex-col items-center gap-1 text-gold">
          <HomeIcon className="w-6 h-6" />
          <span className="text-[10px] font-bold">الرئيسية</span>
        </Link>
        <Link
          href="/ar/shop"
          className="flex flex-col items-center gap-1 text-chalk-dim hover:text-white transition-colors"
        >
          <ShoppingBagIcon className="w-6 h-6" />
          <span className="text-[10px] font-bold">المتجر</span>
        </Link>
        <Link
          href="/ar/resources"
          className="flex flex-col items-center gap-1 text-chalk-dim hover:text-white transition-colors"
        >
          <BookOpenIcon className="w-6 h-6" />
          <span className="text-[10px] font-bold">المناهج</span>
        </Link>
        <Link
          href="/ar/profile"
          className="flex flex-col items-center gap-1 text-chalk-dim hover:text-white transition-colors"
        >
          <UserIcon className="w-6 h-6" />
          <span className="text-[10px] font-bold">حسابي</span>
        </Link>
      </div>
    </div>
  );
}
