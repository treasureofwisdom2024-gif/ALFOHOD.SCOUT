'use client';
import React, { useEffect, useState } from 'react';
import { useModalContext } from '@/app/context/QuickViewModalContext';
import { AppDispatch, useAppSelector } from '@/redux/store';
import { addItemToCart } from '@/redux/features/cart-slice';
import { useDispatch } from 'react-redux';
import Image from 'next/image';
import { usePreviewSlider } from '@/app/context/PreviewSliderContext';
import { updateproductDetails } from '@/redux/features/product-details';
import { ShieldCheck, X, Minus, Plus, Heart } from 'lucide-react';
const QuickViewModal = () => {
  const { isModalOpen, closeModal } = useModalContext();
  const { openPreviewModal } = usePreviewSlider();
  const [quantity, setQuantity] = useState(1);
  const dispatch = useDispatch<AppDispatch>();
  const product = useAppSelector((state) => state.quickViewReducer.value);
  const [activePreview, setActivePreview] = useState(0);
  const handlePreviewSlider = () => {
    dispatch(updateproductDetails(product));
    openPreviewModal();
  };
  const handleAddToCart = () => {
    dispatch(addItemToCart({ ...product, quantity }));
    closeModal();
  };
  useEffect(() => {
    function handleClickOutside(event: any) {
      if (!event.target.closest('.modal-content')) {
        closeModal();
      }
    }
    if (isModalOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      setQuantity(1);
    };
  }, [isModalOpen, closeModal]);
  if (!isModalOpen) return null;
  return (
    <div className="fixed inset-0 z-[99999] bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white w-full max-w-[1000px] rounded-3xl shadow-2xl relative modal-content overflow-hidden flex flex-col md:flex-row animate-in fade-in zoom-in duration-300">
        {/* زر الإغلاق */}
        <button onClick={closeModal} className="absolute top-5 right-5 z-50 p-2 bg-gray-100 rounded-full hover:bg-red-500 hover:text-white transition-all">
          <X size={20} />
        </button>
        {/* صور المنتج */}
        <div className="w-full md:w-1/2 p-6 bg-gray-50 flex gap-4">
          <div className="flex flex-col gap-3">
            {product.imgs.thumbnails?.map((img, key) => (
              <button key={key} onClick={() => setActivePreview(key)} className={w-16 h-16 rounded-xl overflow-hidden border-2 transition-all \}>
                <Image src={img || ''} alt="thumb" width={64} height={64} className="object-cover h-full w-full" />
              </button>
            ))}
          </div>
          <div className="flex-1 bg-white rounded-2xl border border-gray-200 flex items-center justify-center relative group">
             {product?.imgs?.previews?.[activePreview] && (
              <Image src={product.imgs.previews[activePreview]} alt="main" width={400} height={400} className="object-contain p-4" />
            )}
          </div>
        </div>
        {/* تفاصيل المنتج وسياسة الارتجاع */}
        <div className="w-full md:w-1/2 p-10 text-right" dir="rtl">
          <span className="text-[10px] font-black bg-blue text-white px-3 py-1 rounded-full uppercase mb-4 inline-block">Alfohod Choice</span>
          <h2 className="text-2xl font-black text-dark mb-3">{product.title}</h2>
          <div className="flex items-center gap-4 mb-6">
            <span className="text-3xl font-black text-blue">$\</span>
            <span className="text-lg text-gray-400 line-through font-bold">$\</span>
          </div>
          {/* 🛡️ إضافة سياسة الارتجاع بوضوح */}
          <div className="bg-blue/5 border border-blue/10 p-4 rounded-2xl mb-8">
            <div className="flex items-center gap-2 text-blue font-bold mb-1">
              <ShieldCheck size={18} />
              <span>سياسة الارتجاع والضمان</span>
            </div>
            <p className="text-xs text-gray-600 leading-relaxed">
              يمكنك استرجاع المنتج خلال **7 أيام** من الاستلام بشرط أن يكون بـ **حالة المصنع** الأصلية. عذراً، لا يتم الاسترجاع في حال **الاستخدام**.
            </p>
          </div>
          {/* التحكم في الكمية والإضافة */}
          <div className="space-y-6">
            <div className="flex items-center gap-6">
              <span className="font-bold text-dark">الكمية:</span>
              <div className="flex items-center bg-gray-100 rounded-xl p-1">
                <button onClick={() => setQuantity(q => q + 1)} className="p-2 hover:bg-white rounded-lg transition-all text-blue"><Plus size={18}/></button>
                <span className="px-6 font-black text-lg">{quantity}</span>
                <button onClick={() => quantity > 1 && setQuantity(q => q - 1)} className="p-2 hover:bg-white rounded-lg transition-all text-red-500"><Minus size={18}/></button>
              </div>
            </div>
            <div className="flex gap-4">
              <button onClick={handleAddToCart} className="flex-[3] bg-blue text-white py-4 rounded-2xl font-black text-lg hover:bg-black transition-all shadow-xl active:scale-95">
                إضافة للسلة 🛒
              </button>
              <button className="flex-1 bg-gray-100 rounded-2xl flex items-center justify-center hover:bg-red-50 hover:text-red-500 transition-all">
                <Heart size={24} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
export default QuickViewModal;
