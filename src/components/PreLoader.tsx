'use client';
import React, { useEffect, useState } from 'react';
const PreLoader = () => {
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const handleLoad = () => setLoading(false);
    if (document.readyState === 'complete') {
      setLoading(false);
    } else {
      window.addEventListener('load', handleLoad);
      const timeout = setTimeout(() => setLoading(false), 3000);
      return () => {
        window.removeEventListener('load', handleLoad);
        clearTimeout(timeout);
      };
    }
  }, []);
  if (!loading) return null;
  return (
    <div className="fixed inset-0 z-[999999] flex items-center justify-center bg-white transition-opacity duration-500">
      <div className="flex flex-col items-center gap-4">
        <div className="h-16 w-16 animate-spin rounded-full border-4 border-solid border-blue border-t-transparent"></div>
        <div className="flex flex-col items-center">
           <span className="text-xl font-bold text-black uppercase tracking-widest">AL<span className="text-blue">FOHOD</span></span>
           <span className="text-[10px] text-gray-400 font-medium">L O A D I N G</span>
        </div>
      </div>
    </div>
  );
};
export default PreLoader;
