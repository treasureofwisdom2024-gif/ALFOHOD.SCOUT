'use client'
import React from "react";
import Image from "next/image";
import Link from "next/link";
const categories = [
  { title: "«·ﬂ‘«›… «·»Õ—Ì…", img: "/images/categories/sea.png", count: "12 „‰ Ã", bg: "bg-blue-light-5" },
  { title: "«·ﬂ‘«›… «·ÃÊÌ…", img: "/images/categories/air.png", count: "8 „‰ Ã« ", bg: "bg-gray-2" },
  { title: "ﬂ‘«›… «·› Ì«‰", img: "/images/categories/boys.png", count: "15 „‰ Ã", bg: "bg-green-light-6" },
  { title: "«·„—‘œ« ", img: "/images/categories/girls.png", count: "10 „‰ Ã« ", bg: "bg-red-light-6" },
  { title: "√œÊ«  «· ŒÌÌ„", img: "/images/categories/camp.png", count: "25 „‰ Ã", bg: "bg-orange-light-5" },
  { title: " ﬂ‰Ê·ÊÃÌ« «·ﬂ‘«›…", img: "/images/categories/tech.png", count: "5 „‰ Ã« ", bg: "bg-teal-light-5" },
];
const CategorySection = () => {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-[1170px] mx-auto px-4">
        <div className="flex items-center justify-between mb-10">
          <h2 className="text-heading-4 font-bold text-dark"> ”Êﬁ Õ”» «·ﬁ”„</h2>
          <Link href="/shop" className="text-green font-medium hover:underline">⁄—÷ «·ﬂ·</Link>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-7.5">
          {categories.map((cat, index) => (
            <Link href="/shop" key={index} className="group text-center">
              <div className={\\ w-full aspect-square rounded-2xl flex items-center justify-center mb-4 group-hover:shadow-3 transition-all duration-300 border border-transparent group-hover:border-green\}>
                <div className="relative w-16 h-16 group-hover:scale-110 transition-transform">
                   <div className="w-full h-full bg-dark/5 rounded-full flex items-center justify-center font-bold text-dark/20 text-[10px]">IMAGE</div>
                </div>
              </div>
              <h3 className="font-bold text-dark text-custom-sm mb-1">{cat.title}</h3>
              <p className="text-2xs text-body">{cat.count}</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};
export default CategorySection;
