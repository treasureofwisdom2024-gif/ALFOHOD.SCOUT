import { urlForImage } from "@/sanity/lib/image";
import Image from "next/image";
export default function Team({ title, team }: any) {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-6 text-right" dir="rtl">
        <h2 className="text-3xl font-black mb-12">{title}</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {team?.map((member: any) => {
            const imgUrl = member.image
              ? urlForImage(member.image)?.width(400).height(400).url()
              : null;
            return (
              <div key={member._key} className="text-center">
                <div className="relative w-40 h-40 mx-auto rounded-full overflow-hidden mb-4 bg-slate-100">
                  {imgUrl && (
                    <Image
                      src={imgUrl}
                      alt={member.name}
                      fill
                      className="object-cover"
                    />
                  )}
                </div>
                <h4 className="font-bold">{member.name}</h4>
                <p className="text-slate-500 text-sm">{member.role}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
