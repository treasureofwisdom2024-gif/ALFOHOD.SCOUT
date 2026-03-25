"use client";

import React, { useState } from "react";
import { libraries, Library } from "@/lib/libraryData";
import Link from "next/link";

export default function HeroSection() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<Library[]>([]);

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setQuery(val);
    if (val.length > 1) {
      const filtered = libraries.filter(
        (lib) =>
          lib.name.toLowerCase().includes(val.toLowerCase()) ||
          lib.county.toLowerCase().includes(val.toLowerCase()),
      );
      setResults(filtered);
    } else {
      setResults([]);
    }
  };

  return (
    <section className="relative min-h-[70vh] flex items-center bg-navy text-white pt-24 pb-12 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 w-full grid lg:grid-cols-2 gap-12 items-center relative z-10">
        <div>
          <h1 className="font-display text-5xl lg:text-7xl mb-6 leading-tight tracking-tight">
            Find Your <span className="text-gold">Space.</span>
          </h1>
          <p className="text-xl text-white/70 mb-8 max-w-md">
            Access 1,247 verified public libraries and digital archives across
            the state.
          </p>

          <div className="relative max-w-md">
            <input
              type="text"
              value={query}
              onChange={handleSearch}
              placeholder="Search by library name or county..."
              className="w-full px-6 py-4 rounded-xl bg-white/10 border border-gold/30 text-white placeholder:text-white/30 focus:bg-white/15 focus:border-gold outline-none transition-all shadow-2xl"
            />

            {/* قائمة نتائج البحث الذكية */}
            {results.length > 0 && (
              <div className="absolute top-full left-0 right-0 bg-white text-navy mt-2 rounded-xl shadow-2xl overflow-hidden z-[100] border border-gold/20 animate-in fade-in slide-in-from-top-2 duration-300">
                {results.map((lib) => (
                  <Link
                    href={`/library/${lib.id}`}
                    key={lib.id}
                    className="block px-5 py-4 hover:bg-gold/10 border-b border-gray-100 last:border-0 transition-colors group"
                  >
                    <span className="font-bold block group-hover:text-gold transition-colors">
                      {lib.name}
                    </span>
                    <span className="text-xs text-slate-light">
                      {lib.county} County
                    </span>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="hidden lg:block h-[500px] relative photo-frame rounded-3xl overflow-hidden shadow-2xl border border-gold/10">
          <img
            src="https://images.unsplash.com/photo-1481627834876-b7833e8f5570?auto=format&fit=crop&w=1200"
            className="w-full h-full object-cover"
            alt="Library Interior"
          />
          <div className="absolute inset-0 bg-navy/20"></div>
        </div>
      </div>
      <div className="absolute inset-0 hero-grid-lines opacity-20 pointer-events-none"></div>
    </section>
  );
}
