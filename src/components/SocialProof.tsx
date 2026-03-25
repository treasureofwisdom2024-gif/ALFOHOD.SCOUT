"use client";
import React, { useState, useEffect } from "react";
import AppIcon from "./ui/AppIcon";

export default function SocialProof() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setShow(true), 3000);
    return () => clearTimeout(timer);
  }, []);

  if (!show) return null;

  return (
    <div className="fixed bottom-24 right-6 z-40 animate-slide-in">
      <div className="bg-charcoal border border-gold/20 p-4 rounded-2xl flex items-center gap-4 shadow-2xl backdrop-blur-md max-w-xs">
        <div className="w-12 h-12 bg-gold/10 rounded-full flex items-center justify-center">
          <AppIcon name="ShoppingBagIcon" className="text-gold" />
        </div>
        <div className="text-right">
          <p className="text-xs text-chalk-dim">طلب جديد منذ قليل</p>
          <p className="text-sm font-bold text-chalk">
            القائد خالد اشترى منديل الفهود
          </p>
        </div>
      </div>
    </div>
  );
}
