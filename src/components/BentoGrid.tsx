"use client";
import React from "react";
import AppImage from "@/components/ui/AppImage";

const items = [
  {
    title: "منديل الفهود الملكي",
    category: "الأكثر طلباً",
    size: "col-span-12 md:col-span-8",
    img: "https://images.pexels.com/photos/1566412/pexels-photo-1566412.jpeg",
  },
  {
    title: "باجة التميز الذهبية",
    category: "إصدار محدود",
    size: "col-span-12 md:col-span-4",
    img: "https://images.pexels.com/photos/2081199/pexels-photo-2081199.jpeg",
  },
];

export default function BentoGrid() {
  return (
    <section className="py-20 px-6 max-w-7xl mx-auto">
      <h2 className="text-3xl font-display font-800 text-gold mb-10 text-right">
        مقتنيات النخبة
      </h2>
      <div className="grid grid-cols-12 gap-4">
        {items.map((item, i) => (
          <div
            key={i}
            className={`bento-tile group ${item.size} aspect-video md:aspect-auto relative min-h-[350px] overflow-hidden`}
          >
            <AppImage
              src={item.img}
              alt={item.title}
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-obsidian/95 via-transparent p-8 flex flex-col justify-end text-right">
              <span className="text-gold text-xs font-bold mb-2 uppercase tracking-widest">
                {item.category}
              </span>
              <h3 className="text-2xl font-display font-700 text-chalk">
                {item.title}
              </h3>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
