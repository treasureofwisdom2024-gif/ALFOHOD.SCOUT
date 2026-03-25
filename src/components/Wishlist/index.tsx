'use client';
import React from 'react';
import Link from 'next/link';
import { useAppSelector, useAppDispatch } from '@/redux/store';
import { removeFromWishlist } from '@/redux/slices/wishlistSlice';
import { addToCart } from '@/redux/slices/cartSlice';
import { HeartOff, ShoppingCart, ArrowRight } from 'lucide-react';
import toast from 'react-hot-toast';
const Wishlist = () => {
  const wishlistItems = useAppSelector((state) => state.wishlistReducer.items);
  const dispatch = useAppDispatch();
  const handleMoveToCart = (product: any) => {
    dispatch(addToCart(product));
    dispatch(removeFromWishlist(product.id));
    toast.success('تم نقل المنتج للسلة! 🛒');
  };
  return (
    <div className="max-w-[1170px] mx-auto px-4 py-20" dir="rtl">
      <div className="flex items-center justify-between mb-10">
        <h1 className="text-3xl font-black text-dark">قائمة أمنياتي 💖</h1>
        <span className="bg-blue/10 text-blue px-4 py-1 rounded-full font-bold text-sm">
          {wishlistItems.length} منتجات
        </span>
      </div>
      {wishlistItems.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {wishlistItems.map((item: any) => (
            <div key={item.id} className="group bg-white rounded-3xl border border-gray-100 overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300">
              <div className="relative aspect-square overflow-hidden bg-gray-50">
                <img 
                  src={item.imgs?.previews[0]} 
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" 
                />
                <button 
                  onClick={() => dispatch(removeFromWishlist(item.id))}
                  className="absolute top-4 right-4 w-10 h-10 bg-white/80 backdrop-blur-md text-red-500 rounded-2xl flex items-center justify-center hover:bg-red-500 hover:text-white transition-all shadow-sm"
                  title="إزالة من القائمة"
                >
                  <HeartOff size={18} />
                </button>
              </div>
              <div className="p-6">
                <h3 className="font-bold text-lg text-dark mb-2 truncate">{item.title}</h3>
                <div className="flex items-center gap-3 mb-6">
                  <span className="text-blue font-black text-xl">{item.discountedPrice} ر.س</span>
                  {item.price > item.discountedPrice && (
                    <span className="text-gray-400 line-through text-sm">{item.price} ر.س</span>
                  )}
                </div>
                <button 
                  onClick={() => handleMoveToCart(item)}
                  className="w-full flex items-center justify-center gap-3 bg-dark text-white font-bold py-4 rounded-2xl hover:bg-blue transition-all active:scale-95"
                >
                  <ShoppingCart size={18} />
                  نقل إلى السلة
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-20 bg-gray-50 rounded-3xl border-2 border-dashed border-gray-200">
          <div className="mb-6 flex justify-center text-gray-300">
            <HeartOff size={80} strokeWidth={1} />
          </div>
          <h2 className="text-2xl font-black text-dark mb-4">قائمة الرغبات فارغة!</h2>
          <p className="text-gray-500 mb-8 font-bold">يبدو أنك لم تختر أي منتجات لتكون في مفضلتك بعد.</p>
          <Link 
            href="/shop" 
            className="inline-flex items-center gap-2 bg-blue text-white px-8 py-4 rounded-2xl font-black hover:bg-dark transition-all"
          >
            استعرض المنتجات الآن
            <ArrowRight size={18} />
          </Link>
        </div>
      )}
    </div>
  );
};
export default Wishlist;
