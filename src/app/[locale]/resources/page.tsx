import {getTranslations, setRequestLocale} from 'next-intl/server';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import {Button} from '@/components/ui/button';
import { getResources } from '@/sanity/queries';

type Props = {
  params: Promise<{locale: string}>;
};

export default async function ResourcesPage({params}: Props) {
  const {locale} = await params;
  setRequestLocale(locale);
  const t = await getTranslations({locale, namespace: 'Navigation'});
  const resources = await getResources();

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1 py-16">
        <div className="container mx-auto px-4">
          <div className="flex flex-col mb-12 gap-4 text-start rtl:text-right">
            <h1 className="text-4xl font-bold text-primary">Library & Resources</h1>
            <p className="text-muted-foreground mt-2 text-lg">Download official scouting manuals, guidelines, and materials.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 rtl:text-right text-start">
            {resources.length > 0 ? resources.map((r: any) => (
              <div key={r._id} className="border p-8 rounded-3xl hover:border-primary transition-colors bg-card shadow-sm flex flex-col justify-between">
                <div>
                  <h2 className="text-2xl font-bold mb-4">{r.title[locale] || r.title.en}</h2>
                  <p className="text-muted-foreground mb-6 line-clamp-3">
                    {r.description ? (r.description[locale] || r.description.en) : ''}
                  </p>
                </div>
                <div className="mt-auto">
                   <div className="h-2 w-12 bg-accent rounded-full mb-6" />
                   {r.fileUrl ? (
                     <a href={r.fileUrl} download target="_blank" rel="noopener noreferrer">
                       <Button className="w-full font-bold shadow hover:-translate-y-1 transition duration-300">Download PDF</Button>
                     </a>
                   ) : (
                     <Button disabled className="w-full font-bold bg-muted text-muted-foreground">Not Available</Button>
                   )}
                </div>
              </div>
            )) : (
              <p className="text-muted-foreground">No resources available for download.</p>
            )}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
