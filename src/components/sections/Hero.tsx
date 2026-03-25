import { urlForImage } from "@/sanity/lib/image";
import Image from "next/image";
import Link from "next/link";
export default function Hero({
  heading,
  subheading,
  button,
  backgroundImage,
  textColor,
}: any) {
  const bgUrl = backgroundImage ? urlForImage(backgroundImage)?.url() : null;
  return (
    <section className="relative h-[80vh] flex items-center justify-center bg-slate-900">
      {bgUrl && (
        <Image
          src={bgUrl}
          alt=""
          fill
          className="object-cover opacity-50"
          priority
        />
      )}
      <div className="relative z-10 text-center px-6" dir="rtl">
        <h1 className="text-4xl md:text-7xl font-black mb-6 text-white">
          {heading}
        </h1>
        <p className="text-lg md:text-2xl mb-10 text-white opacity-90">
          {subheading}
        </p>
        {button?.link && (
          <Link
            href={button.link}
            className="bg-blue-600 text-white px-10 py-4 rounded-full font-bold"
          >
            {button.text}
          </Link>
        )}
      </div>
    </section>
  );
}
