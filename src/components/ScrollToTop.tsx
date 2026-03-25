'use client';
import { useEffect, useState } from 'react';
import { ChevronUp } from 'lucide-react';
export default function ScrollToTop() {
  const [isVisible, setIsVisible] = useState(false);
  // وظيفة الصعود للأعلى بسلاسة
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };
  useEffect(() => {
    const toggleVisibility = () => {
      // إظهار الزر بعد النزول لـ 300 بكسل
      if (window.scrollY > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };
    window.addEventListener('scroll', toggleVisibility);
    return () => window.removeEventListener('scroll', toggleVisibility);
  }, []);
  return (
    <div className="fixed bottom-8 right-8 z-[9999]">
      <button
        onClick={scrollToTop}
        aria-label="Scroll to top"
        className={
          flex items-center justify-center 
          w-12 h-12 rounded-full shadow-2xl 
          bg-blue text-white transition-all duration-300 
          hover:bg-dark hover:-translate-y-2 active:scale-90
          \
        }
      >
        <ChevronUp size={28} strokeWidth={3} />
      </button>
    </div>
  );
}
