'use client'
import React from "react";
const SCOUT_GROUPS = [
  { id: "sea", name: "«·ﬂ‘«›… «·»Õ—Ì…", color: "bg-blue" },
  { id: "air", name: "«·ﬂ‘«›… «·ÃÊÌ…", color: "bg-sky-400" },
  { id: "boys", name: "ﬂ‘«›… «·› Ì«‰", color: "bg-green" },
  { id: "girls", name: "«·„—‘œ« ", color: "bg-red-500" },
  { id: "casual", name: "„·«»” ⁄«„… (√ÿ›«·/‘»«»)", color: "bg-dark" },
  { id: "camping", name: "√œÊ«  «· ŒÌÌ„", color: "bg-orange-500" },
];
const ShopSidebar = ({ activeGroup, setGroup }: any) => {
  return (
    <div className="bg-white p-6 rounded-2xl shadow-1 border border-gray-3">
      <h3 className="font-bold text-dark text-lg mb-6 border-b pb-4"> ’‰Ì›«  «·Ã„⁄Ì« </h3>
      <div className="space-y-3">
        {SCOUT_GROUPS.map((group) => (
          <button
            key={group.id}
            onClick={() => setGroup(group.id)}
            className={\w-full flex items-center gap-3 p-3 rounded-xl transition-all \\}
          >
            <span className={\w-3 h-3 rounded-full \\}></span>
            <span className="font-medium text-custom-sm uppercase text-right flex-1">{group.name}</span>
          </button>
        ))}
      </div>
      <div className="mt-10 pt-10 border-t border-gray-3">
        <h3 className="font-bold text-dark text-lg mb-6">›· — «·”⁄—</h3>
        <input type="range" className="w-full accent-green" min="0" max="5000" />
        <div className="flex justify-between text-xs mt-2 text-body">
          <span>0 EGP</span>
          <span>5000 EGP</span>
        </div>
      </div>
    </div>
  );
};
export default ShopSidebar;
