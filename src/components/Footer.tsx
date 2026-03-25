'use client';
import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Facebook, Instagram, Twitter, Phone, Mail, MapPin, ShieldCheck } from 'lucide-react';
const Footer = () => {
  return (
    <footer className="bg-white border-t border-gray-100 pt-16 pb-8" dir="rtl">
      <div className="max-w-[1170px] mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* العمود الأول: البراند */}
          <div className="space-y-6">
            <Link href="/" className="text-2xl font-black text-dark uppercase tracking-tighter">
              AL<span className="text-blue">FOHOD</span>
            </Link>
            <p className="text-gray-500 text-sm leading-relaxed">
              متجر الفهد وجهتك الأولى للحصول على أرقى المنتجات بأعلى جودة. نحن نجمع بين الفخامة وسرعة التوصيل.
            </p>
            <div className="flex gap-4">
              <Link href="#" className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center text-gray-400 hover:bg-blue hover:text-white transition-all">
                <Facebook size={18} />
              </Link>
              <Link href="#" className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center text-gray-400 hover:bg-blue hover:text-white transition-all">
                <Instagram size={18} />
              </Link>
              <Link href="#" className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center text-gray-400 hover:bg-blue hover:text-white transition-all">
                <Twitter size={18} />
              </Link>
            </div>
          </div>
          {/* العمود الثاني: روابط سريعة */}
          <div>
            <h4 className="font-bold text-dark mb-6 text-lg">روابط تهمك</h4>
            <ul className="space-y-4 text-gray-500 text-sm">
              <li><Link href="/shop" className="hover:text-blue transition-colors">متجرنا</Link></li>
              <li><Link href="/cart" className="hover:text-blue transition-colors">سلة المشتريات</Link></li>
              <li><Link href="/checkout" className="hover:text-blue transition-colors">إتمام الدفع</Link></li>
              <li><Link href="/wishlist" className="hover:text-blue transition-colors">قائمة الأمنيات</Link></li>
            </ul>
          </div>
          {/* العمود الثالث: الدعم والسياسات */}
          <div>
            <h4 className="font-bold text-dark mb-6 text-lg">الدعم الفني</h4>
            <ul className="space-y-4 text-gray-500 text-sm">
              <li className="flex items-center gap-2 text-blue font-bold italic">
                <ShieldCheck size={16} />
                <span>ارتجاع خلال 7 أيام</span>
              </li>
              <li><Link href="#" className="hover:text-blue transition-colors">سياسة الاستبدال</Link></li>
              <li><Link href="#" className="hover:text-blue transition-colors">الأسئلة الشائعة</Link></li>
              <li><Link href="#" className="hover:text-blue transition-colors">تتبع طلبك</Link></li>
            </ul>
          </div>
          {/* العمود الرابع: اتصل بنا */}
          <div>
            <h4 className="font-bold text-dark mb-6 text-lg">تواصل معنا</h4>
            <ul className="space-y-4 text-gray-500 text-sm">
              <li className="flex items-center gap-3">
                <MapPin size={18} className="text-blue" />
                <span>الإسكندرية، مصر</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={18} className="text-blue" />
                <span>+20 123 456 789</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={18} className="text-blue" />
                <span>support@alfohod.com</span>
              </li>
            </ul>
          </div>
        </div>
        {/* الجزء السفلي: الحقوق وطرق الدفع */}
        <div className="border-t border-gray-100 pt-8 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-gray-400 text-xs">
            © 2026 جميع الحقوق محفوظة لمتجر الفهد. صُنع بكل فخر.
          </p>
          <div className="flex items-center gap-4 grayscale opacity-50">
             <Image src="/images/icons/visa.svg" alt="Visa" width={40} height={25} />
             <Image src="/images/icons/mastercard.svg" alt="Mastercard" width={40} height={25} />
             <Image src="/images/icons/cash.svg" alt="Cash on delivery" width={40} height={25} />
          </div>
        </div>
      </div>
    </footer>
  );
};
export default Footer;
