import {getTranslations, setRequestLocale} from 'next-intl/server';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { getTeamMembers } from '@/sanity/queries';
import Image from 'next/image';

type Props = {
  params: Promise<{locale: string}>;
};

export default async function AboutPage({params}: Props) {
  const {locale} = await params;
  setRequestLocale(locale);
  const t = await getTranslations({locale, namespace: 'Navigation'});
  const teamMembers = await getTeamMembers();

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        <section className="relative bg-muted/30 py-16 overflow-hidden">
          <div className="absolute inset-0 -z-10">
            <Image src="/images/about-hero.jpg" alt="About Scouts Background" fill className="object-cover opacity-10" />
          </div>
          <div className="container mx-auto px-4 relative z-10">
            <h1 className="text-4xl font-bold text-primary mb-8">{t('about')}</h1>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              <div className="space-y-6">
                <h2 className="text-2xl font-semibold">Our Mission</h2>
                <p className="text-muted-foreground leading-relaxed">
                  To contribute to the education of young people, through a value system based on the Scout Promise and Law, to help build a better world where people are self-fulfilled as individuals and play a constructive role in society.
                </p>
              </div>
              <div className="space-y-6">
                <h2 className="text-2xl font-semibold">Our Vision</h2>
                <p className="text-muted-foreground leading-relaxed">
                  By 2030, Scouting will be the world’s leading educational youth movement, enabling 100 million young people to be active citizens creating positive change in their communities and in the world based on shared values.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="py-16">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl font-bold mb-12">Meet Our Leaders</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {teamMembers.length > 0 ? teamMembers.map((member: any) => (
                <div key={member._id} className="group text-start rtl:text-right">
                  <div className="aspect-square bg-muted rounded-2xl mb-4 overflow-hidden relative">
                    <Image src={member.imageUrl || 'https://images.unsplash.com/photo-1542385262-cdf06b2fbd20?auto=format&fit=crop&q=80'} alt={member.name[locale] || member.name.en} fill sizes="(max-width: 768px) 100vw, 25vw" className="object-cover" />
                    <div className="absolute inset-0 bg-primary/10 group-hover:bg-transparent transition-colors z-10 pointer-events-none" />
                  </div>
                  <h3 className="font-bold text-lg">{member.name[locale] || member.name.en}</h3>
                  <p className="text-sm text-muted-foreground">{member.rank ? (member.rank[locale] || member.rank.en) : 'Leader'}</p>
                </div>
              )) : (
                <p className="col-span-1 sm:col-span-2 lg:col-span-4 text-muted-foreground">No leadership profiles published yet.</p>
              )}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
