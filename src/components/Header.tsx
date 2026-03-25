'use client';
import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useAppSelector } from '@/redux/store';
import { ShoppingCart, Heart, Search, Menu, X, User } from 'lucide-react';
const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  // جلب عدد المنتجات في السلة من الـ Redux
  const cartItems = useAppSelector((state) => state.cartReducer.items);
  const cartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  return (
    <header className={ixed top-0 left-0 w-full z-[9999] transition-all duration-300 \}>
      <div className="max-w-[1170px] mx-auto px-4 flex items-center justify-between" dir="rtl">
        {/* اللوجو */}
        <Link href="/" className="text-2xl font-black text-dark tracking-tighter">
          AL<span className="text-blue">FOHOD</span>
        </Link>
        {/* القائمة الرئيسية (Desktop) */}
        <nav className="hidden md:flex items-center gap-8 font-bold text-sm">
          <Link href="/" className="hover:text-blue transition-colors">الرئيسية</Link>
          <Link href="/shop" className="hover:text-blue transition-colors">المتجر</Link>
          <Link href="/offers" className="text-red-500 hover:text-red-600">العروض 🔥</Link>
          <Link href="/contact" className="hover:text-blue transition-colors">تواصل معنا</Link>
        </nav>
        {/* الأيقونات */}
        <div className="flex items-center gap-5">
          <button className="hidden sm:block text-dark hover:text-blue transition-colors">
            <Search size={20} />
          </button>
          <Link href="/wishlist" className="relative text-dark hover:text-blue transition-colors">
            <Heart size={20} />
          </Link>
          <Link href="/cart" className="relative group">
            <ShoppingCart size={22} className="text-dark group-hover:text-blue transition-colors" />
            {cartCount > 0 && (
              <span className="absolute -top-2 -left-2 bg-blue text-white text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center animate-bounce">
                {cartCount}
              </span>
            )}
          </Link>
          <button 
            className="md:hidden text-dark"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>
      {/* قائمة الموبايل */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 p-4 space-y-4 font-bold text-center animate-in slide-in-from-top duration-300">
          <Link href="/" className="block py-2">الرئيسية</Link>
          <Link href="/shop" className="block py-2">المتجر</Link>
          <Link href="/offers" className="block py-2 text-red-500">العروض 🔥</Link>
          <Link href="/contact" className="block py-2 border-b pb-4">تواصل معنا</Link>
        </div>
      )}
    </header>
  );
};
export default Header;
