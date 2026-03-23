import {getTranslations, setRequestLocale} from 'next-intl/server';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import {Button} from '@/components/ui/button';
import {Link} from '@/i18n/routing';
import Image from 'next/image';
import { getSiteSettings, getHero, getGallery } from '@/sanity/queries';

type Props = {
  params: Promise<{locale: string}>;
};

export default async function IndexPage({params}: Props) {
  const {locale} = await params;
  setRequestLocale(locale);
  const t = await getTranslations({locale, namespace: 'Index'});
  const siteSettings = await getSiteSettings();
  const heroData = await getHero();
  const galleryItems = await getGallery();

  const title = heroData?.title ? (heroData.title[locale] || heroData.title.en) : (siteSettings?.title ? (siteSettings.title[locale] || siteSettings.title.en) : t('title'));
  const description = heroData?.subtitle ? (heroData.subtitle[locale] || heroData.subtitle.en) : (siteSettings?.description ? (siteSettings.description[locale] || siteSettings.description.en) : t('description'));
  const heroBg = heroData?.imageUrl || '/images/hero-bg.jpg';

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative overflow-hidden bg-primary py-24 sm:py-32">
          <div className="container mx-auto px-4 relative z-10 flex flex-col items-center text-center text-white">
            <h1 className="text-4xl font-extrabold tracking-tight sm:text-6xl text-balance">
              {title}
            </h1>
            <p className="mt-6 text-xl leading-8 max-w-2xl opacity-90">
              {description}
            </p>
            <div className="mt-10 flex items-center justify-center gap-x-6">
              <Button size="lg" className="bg-[#FFD700] text-black hover:bg-[#FFD700]/90" asChild>
                <Link href="/programs">{t('welcome')}</Link>
              </Button>
              <Link href="/about" className="text-sm font-semibold leading-6 hover:underline text-white/90">
                Learn more <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
          <div className="absolute inset-0 -z-10 bg-primary-container/20">
            <Image src={heroBg} alt="Hero Background" fill priority className="object-cover" />
            <div className="absolute inset-0 bg-[#622599]/85 mix-blend-multiply" />
          </div>
        </section>

        {/* Gallery Section */}
        <section className="py-24 bg-muted/30">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl text-center mb-12">
              Scouts Gallery
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {galleryItems.length > 0 ? galleryItems.map((item: any) => (
                <div key={item._id} className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-lg group">
                  <Image src={item.imageUrl} alt={item.title?.[locale] || item.title?.en || 'Gallery Image'} fill sizes="(max-width: 768px) 100vw, 33vw" className="object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
              )) : (
                <>
                  <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-lg group">
                    <Image src="/images/gallery-1.jpg" alt="Scouts Action" fill sizes="(max-width: 768px) 100vw, 33vw" className="object-cover group-hover:scale-105 transition-transform duration-500" />
                  </div>
                  <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-lg group">
                    <Image src="/images/gallery-2.jpg" alt="Scouts Digital" fill sizes="(max-width: 768px) 100vw, 33vw" className="object-cover group-hover:scale-105 transition-transform duration-500" />
                  </div>
                  <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-lg group">
                    <Image src="/images/gallery-3.jpg" alt="Community Project" fill sizes="(max-width: 768px) 100vw, 33vw" className="object-cover group-hover:scale-105 transition-transform duration-500" />
                  </div>
                </>
              )}
            </div>
          </div>
        </section>

        {/* Info Section */}
        <section className="py-24">
          <div className="container mx-auto px-4">
            <div className="mx-auto max-w-2xl text-center">
              <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                Ready for Adventure?
              </h2>
              <p className="mt-4 text-lg text-muted-foreground">
                Join ALFOHOD.SCOUT and discover a world of skills, community, and global impact.
              </p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
