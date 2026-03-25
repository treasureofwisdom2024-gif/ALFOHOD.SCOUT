'use client'
import React, { useState } from "react";
const InboundLogistics = () => {
  const [inboundItem, setInboundItem] = useState(null);
  const [quantity, setQuantity] = useState(0);
  // ÏÇáÉ ÊõÓÊÏÚì ÚäÏ ãÓÍ ÈÇÑßæÏ ÇáãäÊÌ ÇáãæÑÏ
  const onInboundScan = (barcode) => {
    // ÇáÈÍË Úä ÇáãäÊÌ İí ŞÇÚÏÉ ÇáÈíÇäÇÊ (ãÍÇßÇÉ)
    const product = { id: barcode, name: "ÍĞÇÁ ßÔİí ÃÓæÏ 42", currentStock: 4 };
    setInboundItem(product);
  };
  const confirmInbound = () => {
    // åäÇ íÊã ÊÍÏíË ÇáãÎÒæä İí Sanity Ãæ Database
    alert(\Êã ÅÖÇİÉ \ ŞØÚÉ áÜ \ ÈäÌÇÍ! ?\);
    setInboundItem(null);
    setQuantity(0);
  };
  return (
    <div className="p-8 bg-white rounded-3xl shadow-2xl border-2 border-green" dir="rtl">
      <h2 className="text-2xl font-black text-dark mb-6 flex items-center gap-3">
        ?? äÙÇã ÊæÑíÏ ÇáÈÖÇÚÉ ÇáÌÏíÏ
      </h2>
      {!inboundItem ? (
        <div className="text-center p-10 border-4 border-dashed border-gray-100 rounded-2xl">
          <div className="text-5xl mb-4">??</div>
          <p className="text-body font-bold text-lg">æÌå ßÇãíÑÇ ÇáÈÇÑßæÏ äÍæ ÇáãäÊÌ ÇáãæÑÏ..</p>
          <button onClick={() => onInboundScan("SHOE-42-B")} className="mt-4 bg-dark text-white px-6 py-2 rounded-full text-xs">ãÍÇßÇÉ ãÓÍ (ÊÌÑÈÉ)</button>
        </div>
      ) : (
        <div className="bg-green/5 p-6 rounded-2xl border border-green/20 animate-in fade-in duration-500">
          <div className="flex justify-between items-center mb-6">
            <div>
              <p className="text-xs text-green font-bold uppercase tracking-widest">Êã ÇáÊÚÑİ Úáì ÇáãäÊÌ:</p>
              <h3 className="text-xl font-black text-dark">{inboundItem.name}</h3>
              <p className="text-xs text-body">ÇáãÎÒæä ÇáÍÇáí: {inboundItem.currentStock} ŞØÚÉ</p>
            </div>
            <div className="bg-white p-3 rounded-xl shadow-sm border font-mono text-xs">{inboundItem.id}</div>
          </div>
          <div className="space-y-4">
            <label className="block text-sm font-bold text-dark">ÇáßãíÉ ÇáãæÑÏÉ (ÇáÊí æÕáÊ ÇáÂä):</label>
            <input 
              type="number" 
              value={quantity}
              onChange={(e) => setQuantity(parseInt(e.target.value))}
              className="w-full p-4 rounded-xl border-2 border-green text-center text-2xl font-black focus:outline-none"
              placeholder="0"
            />
            <div className="flex gap-4">
              <button onClick={confirmInbound} className="flex-[2] bg-green text-white py-4 rounded-xl font-bold text-lg hover:bg-dark transition-all shadow-lg">ÊÃßíÏ ÇáÅÖÇİÉ ááãÎÒä ?</button>
              <button onClick={() => setInboundItem(null)} className="flex-1 bg-gray-200 text-dark py-4 rounded-xl font-bold">ÅáÛÇÁ</button>
            </div>
          </div>
        </div>
      )}
      {/* ÓÌá ÇáÊæÑíÏÇÊ ÇáÃÎíÑÉ ááãÍÇÓÈ */}
      <div className="mt-10 border-t pt-6">
        <h4 className="text-sm font-bold text-gray-400 mb-4 tracking-tighter uppercase">ÂÎÑ ÇáÊæÑíÏÇÊ ÇáÊí ÏÎáÊ ÇáÓíÓÊã:</h4>
        <div className="space-y-2">
           <div className="flex justify-between text-xs p-3 bg-gray-50 rounded-lg border">
              <span className="font-bold">ŞãíÕ ÈÍÑíÉ (100 ŞØÚÉ)</span>
              <span className="text-gray-400 italic font-mono">2026-03-25 10:30 AM</span>
           </div>
        </div>
      </div>
    </div>
  );
};
export default InboundLogistics;
