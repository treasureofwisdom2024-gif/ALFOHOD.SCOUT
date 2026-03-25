"use client";
import React, { useState, useRef } from "react";
import AppImage from "@/components/ui/AppImage";
import AppIcon from "@/components/ui/AppIcon";

export default function HeroSlider() {
  const [sliderPos, setSliderPos] = useState(50);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMove = (e: React.MouseEvent | React.TouchEvent) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x =
      "touches" in e ? e.touches[0].clientX : (e as React.MouseEvent).clientX;
    const relativeX = x - rect.left;
    const position = Math.max(0, Math.min(100, (relativeX / rect.width) * 100));
    setSliderPos(position);
  };

  return (
    <section className="relative pt-32 pb-16 overflow-hidden bg-obsidian">
      <div className="max-w-7xl mx-auto px-6 md:px-10 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <div className="reveal-up visible">
          <div className="flex items-center gap-2 mb-4">
            <span className="w-8 h-[1px] bg-gold" />
            <span className="text-gold font-display font-700 tracking-widest uppercase text-xs">
              مجموعة الفهود الكشفية
            </span>
          </div>
          <h1 className="text-5xl md:text-7xl font-display font-800 text-chalk leading-[1.1] mb-6">
            كن مستعداً..
            <br /> <span className="text-gold-gradient">بكامل أناقتك.</span>
          </h1>
          <p className="text-chalk-dim text-lg mb-8 max-w-md leading-relaxed text-right">
            انضم لعرين الفهود واحصل على التجهيزات الكشفية الرسمية بأعلى معايير
            الجودة.
          </p>
          <div className="flex flex-wrap gap-4">
            <button className="btn-gold px-10 py-4 rounded-full text-sm">
              تسوق التشكيلة
            </button>
            <button className="btn-ghost-gold px-10 py-4 rounded-full text-sm">
              عن الفهود
            </button>
          </div>
        </div>
        <div
          ref={containerRef}
          className="slider-container aspect-[4/5] rounded-3xl shadow-2xl relative"
          onMouseMove={handleMove}
          onTouchMove={handleMove}
        >
          <div className="slider-before absolute inset-0">
            <AppImage
              src="https://images.pexels.com/photos/7521340/pexels-photo-7521340.jpeg"
              alt="العادي"
              fill
              className="object-cover grayscale"
            />
          </div>
          <div
            className="slider-after absolute inset-0 overflow-hidden"
            style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}
          >
            <AppImage
              src="https://images.pexels.com/photos/7521350/pexels-photo-7521350.jpeg"
              alt="زي الفهود"
              fill
              className="object-cover"
            />
          </div>
          <div className="slider-divider" style={{ left: `${sliderPos}%` }}>
            <div className="slider-handle">
              <AppIcon
                name="ArrowsRightLeftIcon"
                size={20}
                className="text-obsidian"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
