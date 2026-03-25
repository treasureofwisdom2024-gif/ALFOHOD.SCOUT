'use client'
import { useSelector } from 'react-redux';
export default function CartSidebar({ isOpen, setIsOpen }: any) {
  const { items, total } = useSelector((state: any) => state.cart);
  const handleWhatsAppCheckout = () => {
    const phoneNumber = "2010XXXXXXXX"; // ?? ÍØ ÑŞã ãæÈÇíá ÇáŞÇÆÏ åäÇ ÈÇáÕíÛÉ ÇáÏæáíÉ
    const message = items.map((item: any) => 
      \- \ (Qty: \) -> \ EGP\
    ).join('%0A');
    const finalUrl = \https://wa.me/\?text=ØáÈ ÌÏíÏ ãä ãÊÌÑ ÇáİåæÏ:%0A------------------%0A\%0A------------------%0AÇáÅÌãÇáí: \ EGP\;
    window.open(finalUrl, '_blank');
  };
  if (!isOpen) return null;
  return (
    // ... ÈÇŞí ßæÏ ÇáÜ UI Çááí ÚãáäÇå ŞÈá ßÏÉ
    <button 
      onClick={handleWhatsAppCheckout}
      className="w-full bg-green text-white py-4 rounded-xl font-bold hover:bg-dark transition-all shadow-2 mt-4"
    >
      ÅÑÓÇá ÇáØáÈ ÚÈÑ WhatsApp ??
    </button>
  );
}
