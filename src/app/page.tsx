import LandingPage from "@/components/Home/LandingPage";
import LibraryStore from "@/components/Books/LibraryStore";
import Reviews from "@/components/Shared/Reviews";
import FAQ from "@/components/Shared/FAQ";
import Blog from "@/components/Shared/Blog";
export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      <LandingPage />
      <section className="py-24 bg-white relative">
        <div className="max-w-7xl mx-auto px-6">
           <h2 className="text-5xl font-black text-dark mb-12 text-right italic border-r-8 border-blue pr-6">مختارات الفهد ��</h2>
           <LibraryStore />
        </div>
      </section>
      <Blog />
      <div className="bg-gray-50/50">
        <Reviews />
      </div>
      <FAQ />
      <footer className="bg-dark text-white py-20 px-8 text-center" dir="rtl">
        <p className="font-black text-2xl italic mb-4">ALFOHOD<span className="text-blue">.</span></p>
        <p className="text-gray-500 font-bold text-xs uppercase tracking-[5px]">Built for Excellence by ALFOHOD DIGITAL © 2026</p>
      </footer>
    </main>
  );
}
