import {getTranslations, setRequestLocale} from 'next-intl/server';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import {Button} from '@/components/ui/button';
import { getStoreItems } from '@/sanity/queries';

type Props = {
  params: Promise<{locale: string}>;
};

export default async function StorePage({params}: Props) {
  const {locale} = await params;
  setRequestLocale(locale);
  const t = await getTranslations({locale, namespace: 'Navigation'});
  const products = await getStoreItems();

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1 py-16">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-4 text-start rtl:text-right">
            <div>
              <h1 className="text-4xl font-bold text-primary">{t('store')}</h1>
              <p className="text-muted-foreground mt-2 text-lg">Official gear for world-class scouts.</p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 rtl:text-right">
            {products.length > 0 ? products.map((p: any) => (
              <div key={p._id} className="group cursor-pointer">
                <div className="aspect-[3/4] bg-muted rounded-3xl mb-4 overflow-hidden relative">
                   {p.imageUrl ? (
                     <img src={p.imageUrl} alt={p.name[locale] || p.name.en} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                   ) : (
                     <div className="absolute inset-0 flex items-center justify-center text-muted-foreground/30 font-bold text-4xl">
                       {(p.name[locale] || p.name.en)[0]}
                     </div>
                   )}
                   {p.category && (
                     <div className="absolute top-4 right-4 bg-accent text-black text-xs font-bold px-3 py-1 rounded-full uppercase">
                       {p.category}
                     </div>
                   )}
                </div>
                <h3 className="font-bold text-xl group-hover:text-primary transition-colors">{p.name[locale] || p.name.en}</h3>
                <p className="text-lg font-medium mt-1">${p.price ? (p.price[locale] || p.price.en) : '0.00'}</p>
                <Button variant="outline" className="w-full mt-4 rounded-full">Add to Cart</Button>
              </div>
            )) : (
              <p className="text-muted-foreground col-span-full">No products available in the store yet.</p>
            )}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
