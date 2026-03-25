'use client'
import Image from 'next/image';
const CATEGORIES = [
  { id: 'sea', title: '«·ﬂ‘«›… «·»Õ—Ì…', img: '/images/icons/anchor.svg', color: 'bg-blue-light-5' },
  { id: 'air', title: '«·ﬂ‘«›… «·ÃÊÌ…', img: '/images/icons/plane.svg', color: 'bg-gray-2' },
  { id: 'boys', title: 'ﬂ‘«›… «·› Ì«‰', img: '/images/icons/fetyan.svg', color: 'bg-green-light-5' },
  { id: 'guides', title: '«·„—‘œ« ', img: '/images/icons/guides.svg', color: 'bg-red-light-5' },
  { id: 'camping', title: '„” ·“„«  «· ŒÌÌ„', img: '/images/icons/tent.svg', color: 'bg-orange-light-5' },
  { id: 'tech', title: ' ﬂ‰Ê·ÊÃÌ« «·ﬂ‘«›…', img: '/images/icons/tech.svg', color: 'bg-teal-light' },
];
export default function CategoryGrid() {
  return (
    <section className="py-15 bg-white">
      <div className="max-w-container mx-auto px-4">
        <h2 className="text-heading-4 font-bold text-dark text-center mb-10"> ”Êﬁ Õ”» «·ﬁ”„</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
          {CATEGORIES.map((cat) => (
            <div key={cat.id} className="group cursor-pointer text-center">
              <div className={\\ w-24 h-24 mx-auto rounded-full flex items-center justify-center border-2 border-transparent group-hover:border-green transition-all duration-300 shadow-2\}>
                <div className="w-12 h-12 relative group-hover:scale-110 transition-transform">
                  {/* Placeholder for Icons */}
                  <div className="w-full h-full bg-dark/10 rounded-full italic text-[10px] flex items-center justify-center">Icon</div>
                </div>
              </div>
              <h3 className="mt-4 font-bold text-custom-sm text-dark group-hover:text-green">{cat.title}</h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
