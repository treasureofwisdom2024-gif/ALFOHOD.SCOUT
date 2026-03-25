'use client';
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ShoppingBag, BookOpen, Globe, User, Menu, X } from "lucide-react";
import Link from "next/link";
import CartDrawer from "./CartDrawer"; // استدعاء السلة الجانبية
const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false); // حالة فتح السلة
  return (
    <>
      <nav className="fixed top-0 w-full z-[100] bg-white/80 backdrop-blur-md border-b border-gray-100" dir="rtl">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          {/* اللوجو */}
          <Link href="/" className="text-2xl font-black italic tracking-tighter text-dark">
            ALFOHOD<span className="text-blue">.</span>
          </Link>
          {/* أزرار التنقل (Desktop) */}
          <div className="hidden md:flex items-center gap-10">
            <Link href="/store" className="flex items-center gap-2 font-black text-sm text-gray-500 hover:text-blue transition-colors">
              <ShoppingBag size={18} /> المتجر
            </Link>
            <Link href="/my-library" className="flex items-center gap-2 font-black text-sm text-gray-500 hover:text-blue transition-colors">
              <BookOpen size={18} /> مكتبتي
            </Link>
          </div>
          {/* أدوات التحكم */}
          <div className="flex items-center gap-4">
            <button className="hidden sm:flex items-center gap-1 font-black text-[10px] bg-gray-50 px-3 py-2 rounded-xl text-gray-400 hover:text-blue transition-all">
              <Globe size={14} /> ENG
            </button>
            <Link href="/auth" className="p-3 bg-gray-50 rounded-2xl text-dark hover:bg-blue hover:text-white transition-all">
              <User size={20} />
            </Link>
            {/* زر فتح السلة */}
            <button 
              onClick={() => setIsCartOpen(true)}
              className="relative p-3 bg-dark text-white rounded-2xl hover:bg-blue transition-all group active:scale-90"
            >
              <ShoppingBag size={20} />
              <span className="absolute -top-1 -right-1 bg-blue text-white text-[10px] w-5 h-5 rounded-full flex items-center justify-center border-2 border-white font-black group-hover:scale-110 transition-transform">
                1
              </span>
            </button>
            {/* زر الموبايل */}
            <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="md:hidden p-2 text-dark">
              {isMobileMenuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
        {/* قائمة الموبايل */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div 
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="absolute top-20 left-0 w-full bg-white border-b border-gray-100 p-6 md:hidden flex flex-col gap-6 font-black shadow-xl"
            >
              <Link href="/store">المتجر</Link>
              <Link href="/my-library">مكتبتي</Link>
              <Link href="/auth">حسابي</Link>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
      {/* استدعاء مكون السلة الجانبية */}
      <CartDrawer isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
    </>
  );
};
export default Navbar;
