"use client";
import Image from "next/image";
import { useState } from "react";

export default function AppImage({
  src,
  alt,
  fill,
  priority,
  className,
  sizes,
}: any) {
  const [isLoading, setLoading] = useState(true);

  return (
    <div className={`relative overflow-hidden bg-white/5 ${className}`}>
      <Image
        src={
          src ||
          "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?q=80&w=500"
        } // صورة احتياطية لو الرابط باظ
        alt={alt || "Alfohod Scout"}
        fill={fill}
        priority={priority}
        sizes={sizes || "100vw"}
        className={`
          duration-700 ease-in-out object-cover
          ${isLoading ? "scale-110 blur-2xl grayscale" : "scale-100 blur-0 grayscale-0"}
        `}
        onLoad={() => setLoading(false)}
      />
    </div>
  );
}
