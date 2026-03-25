"use client";
import React from "react";
import AppIcon from "./AppIcon";

export default function AppLogo({
  text = "مجموعة الفهود",
  size = 32,
  className = "",
}) {
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <div className="bg-gold p-2 rounded-xl shadow-lg shadow-gold/20">
        <AppIcon
          name="SparklesIcon"
          size={size - 8}
          className="text-obsidian"
        />
      </div>
      <span className="text-xl font-display font-900 tracking-tight text-chalk">
        {text}
      </span>
    </div>
  );
}
