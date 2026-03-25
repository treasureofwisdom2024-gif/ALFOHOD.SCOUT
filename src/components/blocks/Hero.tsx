import Image from "next/image";

interface HeroProps {
  heading?: { value: string; _key: string }[];
  tagline?: { value: string; _key: string }[];
  imageUrl?: string;
}

export default function Hero({ heading, tagline, imageUrl }: HeroProps) {
  // دالة لجلب اللغة الحالية (تبسيطاً سنأخذ أول قيمة)
  const title = heading?.[0]?.value || "مجموعة الفهود الكشفية";
  const sub = tagline?.[0]?.value || "أهلاً بكم في العرين";

  return (
    <section className="relative h-[70vh] flex items-center justify-center overflow-hidden bg-black">
      {imageUrl && (
        <Image
          src={imageUrl}
          alt="Scout Hero"
          fill
          className="object-cover opacity-50"
          priority
        />
      )}
      <div className="relative z-10 text-center px-6">
        <h1 className="text-6xl md:text-8xl font-black text-[#ffca28] drop-shadow-lg mb-4">
          {title}
        </h1>
        <p className="text-xl md:text-2xl text-white font-light tracking-widest uppercase">
          {sub}
        </p>
        <div className="mt-8 flex gap-4 justify-center">
          <button className="bg-[#004d40] hover:bg-[#00695c] text-white px-8 py-3 rounded-full font-bold transition">
            اكتشف المتجر 🛒
          </button>
          <button className="border-2 border-white hover:bg-white hover:text-black text-white px-8 py-3 rounded-full font-bold transition">
            المكتبة 📚
          </button>
        </div>
      </div>
    </section>
  );
}
