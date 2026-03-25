'use client'
import React, { useState, useRef } from "react";
const ProductZoom = ({ imageSrc }: { imageSrc: string }) => {
  const [zoomStyle, setZoomStyle] = useState({ display: "none", left: 0, top: 0, backgroundPosition: "0% 0%" });
  const containerRef = useRef<HTMLDivElement>(null);
  const handleMouseMove = (e: React.MouseEvent) => {
    const { left, top, width, height } = containerRef.current!.getBoundingClientRect();
    const x = ((e.pageX - left) / width) * 100;
    const y = ((e.pageY - window.scrollY - top) / height) * 100;
    setZoomStyle({
      display: "block",
      left: \\px\,
      top: \\px\,
      backgroundPosition: \\% \%\
    });
  };
  const handleMouseLeave = () => {
    setZoomStyle({ ...zoomStyle, display: "none" });
  };
  return (
    <div 
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative cursor-crosshair overflow-hidden rounded-2xl border border-gray-200 bg-white"
    >
      <img src={imageSrc} className="w-full h-auto object-contain" alt="Zoomable Product" />
      {/* œ«∆—… «·⁄œ”… «·„ﬂ»—… */}
      <div 
        className="absolute w-[200px] h-[200px] border-4 border-green rounded-full shadow-2xl pointer-events-none z-50 bg-white"
        style={{
          ...zoomStyle,
          backgroundImage: \url(\)\,
          backgroundSize: "250%", // ﬁÊ… «· ﬂ»Ì—
          backgroundRepeat: "no-repeat"
        }}
      />
    </div>
  );
};
export default ProductZoom;
