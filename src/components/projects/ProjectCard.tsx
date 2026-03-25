import { urlForImage } from "@/sanity/lib/image";
import Image from "next/image";
import Link from "next/link";
export default function ProjectCard({ project }: { project: any }) {
  const imageUrl = urlForImage(project.mainImage)?.width(800).url();
  return (
    <Link href={\/projects/\\} className="group block bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-2xl transition-all border border-slate-100">
      <div className="relative h-64 w-full bg-slate-100">
        {imageUrl ? (
          <Image src={imageUrl} alt={project.title || ""} fill className="object-cover group-hover:scale-105 transition-transform duration-500" />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-slate-400 font-bold">بدون صورة</div>
        )}
      </div>
      <div className="p-6 text-right" dir="rtl">
        <h3 className="text-xl font-black text-slate-900 group-hover:text-blue-600 transition-colors">{project.title}</h3>
        <p className="text-slate-500 mt-2 line-clamp-2 text-sm leading-relaxed">{project.overview}</p>
      </div>
    </Link>
  );
}
