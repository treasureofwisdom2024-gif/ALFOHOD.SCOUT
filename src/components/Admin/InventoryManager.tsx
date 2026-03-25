'use client'
import React, { useState, useEffect } from "react";
// „·«ÕŸ…: ” Õ «Ã · À»Ì  npm install html5-qrcode ··⁄„· «·›⁄·Ì
import { Html5QrcodeScanner } from "html5-qrcode";
const InventoryManager = () => {
  const [inventory, setInventory] = useState([
    { id: "SHOE-42-B", name: "Õ–«¡ ﬂ‘›Ì √”Êœ 42", stock: 4, minLimit: 5 },
    { id: "SHIRT-L-G", name: "ﬁ„Ì’ ÃÊÌ… L", stock: 15, minLimit: 10 },
  ]);
  const [scanResult, setScanResult] = useState(null);
  //  ‘€Ì· «·ﬂ«„Ì—« ··„”Õ (Scanner)
  useEffect(() => {
    const scanner = new Html5QrcodeScanner("reader", { fps: 10, qrbox: 250 }, false);
    scanner.render((result) => {
      setScanResult(result);
      // „‰ÿﬁ  ÕœÌÀ «·„Œ“Ê‰ ⁄‰œ «·„”Õ
      handleStockUpdate(result);
    }, (error) => { /* «· ⁄«„· „⁄ «·Œÿ√ */ });
    return () => scanner.clear();
  }, []);
  const handleStockUpdate = (barcode) => {
    setInventory(prev => prev.map(item => 
      item.id === barcode ? { ...item, stock: item.stock - 1 } : item
    ));
  };
  return (
    <div className="p-6 bg-[#f0f4f8] min-h-screen" dir="rtl">
      <div className="max-w-6xl mx-auto space-y-6">
        {/* 1. „‰ÿﬁ… „”Õ «·»«—ﬂÊœ («·”—⁄… ›Ì «·√œ«¡) */}
        <div className="bg-white p-6 rounded-3xl shadow-xl border-4 border-dark">
          <h2 className="text-xl font-black mb-4 flex items-center gap-2">
            ?? „”Õ »«—ﬂÊœ «·„‰ Ã ( ÕœÌÀ ·ÕŸÌ)
          </h2>
          <div id="reader" className="w-full max-w-[400px] mx-auto overflow-hidden rounded-xl border-2 border-dashed border-gray-300"></div>
          {scanResult && <p className="mt-4 text-center text-green font-bold text-sm"> „ «· ⁄—› ⁄·Ï «·„‰ Ã: {scanResult} ?</p>}
        </div>
        {/* 2. Õ«·… «·„Œ“Ê‰ Ê ‰»ÌÂ «·ÿ·»Ì«  («·–ﬂ«¡ «·«’ÿ‰«⁄Ì) */}
        <div className="bg-white p-6 rounded-3xl shadow-lg border border-gray-200">
          <h2 className="text-xl font-black mb-6">??  ﬁ—Ì— «·„Œ“Ê‰ «·ÕÌ</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {inventory.map((item) => (
              <div key={item.id} className={\p-4 rounded-2xl border-2 \\}>
                <div className="flex justify-between items-start mb-2">
                  <h4 className="font-bold text-dark">{item.name}</h4>
                  <span className="text-[10px] text-gray-400 font-mono">{item.id}</span>
                </div>
                <div className="flex justify-between items-end">
                  <div>
                    <p className="text-xs text-body">«·ﬂ„Ì… «·Õ«·Ì…</p>
                    <p className={\	ext-3xl font-black \\}>{item.stock}</p>
                  </div>
                  {item.stock <= item.minLimit && (
                    <button className="bg-red-600 text-white px-3 py-1 rounded-lg text-[10px] font-bold animate-pulse">
                      ≈‰‘«¡ ÿ·»Ì…  Ê—Ìœ ??
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
export default InventoryManager;
