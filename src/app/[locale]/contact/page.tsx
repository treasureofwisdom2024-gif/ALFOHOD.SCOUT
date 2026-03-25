import { getTranslations, setRequestLocale } from "next-intl/server";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import Image from "next/image";

type Props = {
  params: Promise<{ locale: string }>;
};

export default async function ContactPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "Navigation" });

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        <section className="relative overflow-hidden bg-primary py-24 sm:py-32 mb-12">
          <div className="absolute inset-0 -z-10">
            <Image
              src="/images/contact-hero.jpg"
              alt="Contact Scouts Background"
              fill
              priority
              className="object-cover opacity-40"
            />
            <div className="absolute inset-0 bg-[#622599]/85 mix-blend-multiply" />
          </div>
          <div className="container mx-auto px-4 text-center relative z-10">
            <h1 className="text-4xl font-extrabold text-white mb-6 tracking-tight">
              {t("contact")}
            </h1>
          </div>
        </section>
        <div className="container mx-auto px-4 mb-24">
          <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16">
            <div className="space-y-8">
              <p className="text-lg text-muted-foreground leading-relaxed">
                Have questions about joining ALFOHOD.SCOUT? Reach out to us, and
                our team will get back to you shortly.
              </p>

              <div className="space-y-4">
                <div>
                  <h3 className="font-bold">Email</h3>
                  <p className="text-muted-foreground">
                    contact@alfohodscout.com
                  </p>
                </div>
                <div>
                  <h3 className="font-bold">Phone</h3>
                  <p className="text-muted-foreground">+20 123 456 7890</p>
                </div>
              </div>
            </div>

            <div className="bg-muted/30 p-8 rounded-3xl border">
              <form className="space-y-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Name</label>
                  <input
                    className="w-full bg-background border rounded-lg px-4 py-2 focus:ring-2 focus:ring-primary outline-none transition-all"
                    placeholder="Your Name"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Email</label>
                  <input
                    className="w-full bg-background border rounded-lg px-4 py-2 focus:ring-2 focus:ring-primary outline-none transition-all"
                    placeholder="your@email.com"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Message</label>
                  <textarea
                    className="w-full bg-background border rounded-lg px-4 py-2 focus:ring-2 focus:ring-primary outline-none transition-all h-32"
                    placeholder="How can we help?"
                  />
                </div>
                <Button className="w-full rounded-full">Send Message</Button>
              </form>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
