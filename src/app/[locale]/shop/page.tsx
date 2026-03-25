import AppImage from "@/components/ui/AppImage";

const products = [
  {
    id: 1,
    name: "الزي الرسمي - فتيان",
    price: "450 EGP",
    img: "https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?q=80&w=800",
  },
  {
    id: 2,
    name: "كاب الفهود",
    price: "120 EGP",
    img: "https://images.unsplash.com/photo-1588850561407-ed78c282e89b?q=80&w=800",
  },
];

export default function ShopPage() {
  return (
    <div className="min-h-screen pt-24 pb-12 px-6 bg-obsidian">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl font-black text-gold mb-12 border-r-4 border-gold pr-4">
          متجر الفهود
        </h1>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((p) => (
            <div
              key={p.id}
              className="bg-white/5 rounded-3xl p-4 border border-white/10 hover:border-gold/50 transition-all group"
            >
              <div className="relative h-80 w-full rounded-2xl overflow-hidden mb-4">
                <AppImage
                  src={p.img}
                  alt={p.name}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>
              <h2 className="text-xl font-bold text-white">{p.name}</h2>
              <p className="text-gold font-black mt-2">{p.price}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
