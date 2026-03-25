import AppImage from "@/components/ui/AppImage";

export default function ResourcesPage() {
  return (
    <div className="min-h-screen pt-24 bg-obsidian text-right px-8">
      <h1 className="text-4xl font-black text-gold mb-8">المكتبة الكشفية</h1>
      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-6">
        {[1, 2, 3, 4, 5].map((i) => (
          <div
            key={i}
            className="relative aspect-[3/4] rounded-xl overflow-hidden border border-white/10 hover:ring-2 ring-gold transition-all cursor-pointer"
          >
            <AppImage
              src={`https://images.unsplash.com/photo-1544640808-32ca72ac7f67?q=80&w=400&sig=${i}`}
              fill
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent flex items-end p-4">
              <span className="text-white font-bold">كتاب المنهاج {i}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
