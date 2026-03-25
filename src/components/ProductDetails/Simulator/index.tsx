'use client'
import React, { useState } from "react";
const ProductSimulator = ({ images }: { images: string[] }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isRotating, setIsRotating] = useState(false);
  // ãäØŞ ÇáÏæÑÇä ÈÇáÓÍÈ (Drag to Rotate)
  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isRotating) return;
    const sensitivity = 10; // ÍÓÇÓíÉ ÇáÏæÑÇä
    const newIndex = Math.floor(e.pageX / sensitivity) % images.length;
    setCurrentIndex(Math.abs(newIndex));
  };
  return (
    <div 
      className="relative group cursor-grab active:cursor-grabbing select-none"
      onMouseDown={() => setIsRotating(true)}
      onMouseUp={() => setIsRotating(false)}
      onMouseLeave={() => setIsRotating(false)}
      onMouseMove={handleMouseMove}
    >
      {/* ÚÑÖ ÇáÕæÑÉ ÇáÍÇáíÉ ÈäÇÁğ Úáì ÇáÏæÑÇä */}
      <div className="aspect-square bg-gray-50 rounded-2xl overflow-hidden border-2 border-gray-100 flex items-center justify-center">
        <img 
          src={images[currentIndex] || images[0]} 
          alt="Product 360 View"
          className="w-full h-full object-contain pointer-events-none"
        />
        {/* ãÄÔÑ ÊİÇÚáí */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-dark/80 text-white px-4 py-1 rounded-full text-[10px] font-bold flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
          <span>?? ÇÓÍÈ áÊÏæíÑ ÇáãäÊÌ 360°</span>
        </div>
      </div>
      {/* ÔÑíØ ÇáÕæÑ ÇáãÕÛÑÉ ááÊäŞá ÇáÓÑíÚ */}
      <div className="flex gap-2 mt-4 overflow-x-auto pb-2 scrollbar-hide">
        {images.map((img, i) => (
          <div 
            key={i} 
            className={\w-16 h-16 border-2 rounded-lg flex-shrink-0 transition-all \\}
            onMouseEnter={() => setCurrentIndex(i)}
          >
            <img src={img} className="w-full h-full object-cover rounded-md" />
          </div>
        ))}
      </div>
    </div>
  );
};
export default ProductSimulator;
