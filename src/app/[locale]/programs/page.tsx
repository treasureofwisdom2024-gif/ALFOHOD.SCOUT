import { getTranslations, setRequestLocale } from "next-intl/server";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { getPrograms } from "@/sanity/queries";
import Image from "next/image";

type Props = {
  params: Promise<{ locale: string }>;
};

export default async function ProgramsPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "Navigation" });
  const programs = await getPrograms();

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        <div className="relative bg-primary py-24 sm:py-32 overflow-hidden text-primary-foreground mb-12">
          <div className="absolute inset-0 -z-10 bg-primary/20">
            <Image
              src="/images/world-map.jpg"
              alt="Global Scouts Programs"
              fill
              className="object-cover opacity-20 mix-blend-overlay"
            />
          </div>
          <div className="container mx-auto px-4 relative z-10 text-center">
            <h1 className="text-4xl font-extrabold mb-4">{t("programs")}</h1>
            <p className="text-xl max-w-2xl mx-auto opacity-90">
              Discover our transformative educational initiatives and global
              projects.
            </p>
          </div>
        </div>
        <div className="container mx-auto px-4 mb-24 mt-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {programs.length > 0 ? (
              programs.map((p: any) => (
                <div
                  key={p._id}
                  className="border p-8 rounded-3xl hover:border-primary transition-colors bg-card shadow-sm text-start rtl:text-right group cursor-pointer"
                >
                  <div className="relative aspect-video w-full rounded-xl overflow-hidden mb-6 bg-muted">
                    <Image
                      src={
                        p.imageUrl ||
                        "https://images.unsplash.com/photo-1533614767277-2da3cf637955?auto=format&fit=crop&q=80"
                      }
                      alt={p.title[locale] || p.title.en}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <h2 className="text-2xl font-bold mb-4">
                    {p.title[locale] || p.title.en}
                  </h2>
                  <p className="text-muted-foreground mb-6 line-clamp-3">
                    {p.content ? p.content[locale] || p.content.en : ""}
                  </p>
                  <div className="h-2 w-12 bg-accent rounded-full mb-4" />
                  <button className="text-primary font-semibold hover:underline">
                    Learn More →
                  </button>
                </div>
              ))
            ) : (
              <p className="text-muted-foreground">
                No programs or news published yet.
              </p>
            )}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
