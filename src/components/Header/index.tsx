'use client';
import React, { useState, useEffect } from ""react"";
import Link from ""next/link"";
import { useAppSelector } from ""@/redux/store"";
import { ShoppingCart, Heart, User, Menu, X } from ""lucide-react"";
const Navbar = () => {
  const [isSticky, setIsSticky] = useState(false);
  // تجنب أخطاء الريندر لو الـ Store لسه محملش بنسبة 100%
  const wishlistItems = useAppSelector((state) => state.wishlistReducer?.items || []);
  const cartItems = useAppSelector((state) => state.cartReducer?.items || []);
  useEffect(() => {
    const handleScroll = () => {
      setIsSticky(window.scrollY > 10);
    };
    window.addEventListener(""scroll"", handleScroll);
    return () => window.removeEventListener(""scroll"", handleScroll);
  }, []);
  return (
    <header className={ixed top-0 left-0 w-full z-[999] transition-all duration-300 \}>
      <div className=""max-w-[1170px] mx-auto px-4 flex items-center justify-between"" dir=""rtl"">
        {/* اللوجو */}
        <Link href=""/"" className=""text-2xl font-black text-dark tracking-tighter"">
          ALFOHOD<span className=""text-blue"">.</span>
        </Link>
        {/* القائمة الرئيسية (Desktop) */}
        <nav className=""hidden md:flex items-center gap-8 font-bold text-dark"">
          <Link href=""/"" className=""hover:text-blue transition-colors"">الرئيسية</Link>
          <Link href=""/shop"" className=""hover:text-blue transition-colors"">المتجر</Link>
          <Link href=""/contact"" className=""hover:text-blue transition-colors"">تواصل معنا</Link>
        </nav>
        {/* الأيقونات */}
        <div className=""flex items-center gap-4"">
          {/* أيقونة المفضلة */}
          <Link href=""/wishlist"" className=""relative p-2 text-dark hover:text-blue transition-all group"">
            <Heart size={24} className=""group-hover:scale-110 transition-transform"" />
            {wishlistItems.length > 0 && (
              <span className=""absolute -top-1 -right-1 bg-red-500 text-white text-[10px] font-black w-5 h-5 rounded-full flex items-center justify-center animate-bounce"">
                {wishlistItems.length}
              </span>
            )}
          </Link>
          {/* أيقونة السلة */}
          <Link href=""/cart"" className=""relative p-2 text-dark hover:text-blue transition-all group"">
            <ShoppingCart size={24} className=""group-hover:scale-110 transition-transform"" />
            {cartItems.length > 0 && (
              <span className=""absolute -top-1 -right-1 bg-blue text-white text-[10px] font-black w-5 h-5 rounded-full flex items-center justify-center"">
                {cartItems.length}
              </span>
            )}
          </Link>
          <Link href=""/profile"" className=""hidden sm:block p-2 text-dark hover:text-blue transition-all"">
            <User size={24} />
          </Link>
        </div>
      </div>
    </header>
  );
};
export default Navbar;
