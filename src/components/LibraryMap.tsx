"use client";
import React from "react";
import { motion } from "framer-motion";
import { libraries } from "@/lib/libraryData";
import Link from "next/link";
export default function LibraryMap() {
  return (
    <div className="relative w-full h-[500px] bg-navy rounded-[2.5rem] overflow-hidden border border-gold/20 shadow-2xl p-8 mt-10">
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage:
            "radial-gradient(circle, #EAB308 1px, transparent 1px)",
          backgroundSize: "30px 30px",
        }}
      ></div>
      <div className="relative z-10 h-full flex flex-col items-center">
        <h3 className="text-gold font-display text-2xl mb-8 uppercase tracking-widest">
          Live Activity Hub
        </h3>
        <div className="relative w-full h-full">
          {libraries.map((lib, i) => (
            <motion.div
              key={lib.id}
              className="absolute group cursor-pointer"
              style={{ left: `${25 + i * 40}%`, top: `${40}%` }}
            >
              <div className="w-5 h-5 bg-gold rounded-full animate-pulse shadow-[0_0_20px_#EAB308]"></div>
              <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-4 w-48 bg-white p-4 rounded-2xl shadow-2xl opacity-0 group-hover:opacity-100 transition-all z-50">
                <p className="text-navy font-bold text-sm mb-1">{lib.name}</p>
                <p className="text-xs text-slate-light mb-3 italic">
                  Downloads: {lib.checkouts}
                </p>
                <Link
                  href={`/library/${lib.id}`}
                  className="block text-center text-[10px] bg-navy text-white py-2 rounded-lg hover:bg-gold hover:text-navy transition-colors"
                >
                  Access Hub
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
