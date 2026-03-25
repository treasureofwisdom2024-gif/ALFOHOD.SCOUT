import { sanityFetch } from "@/sanity/lib/live";
import { CONTACT_FORM_QUERY } from "@/sanity/lib/queries";
import ContactForm from "@/components/sections/ContactForm";
export default async function ContactPage() {
  // جلب بيانات نموذج الاتصال (افترضنا أن الـ ID هو contactForm)
  const { data: formData } = await sanityFetch({
    query: CONTACT_FORM_QUERY,
    params: { formId: "contactForm" },
  });
  return (
    <main className="min-h-screen pt-20">
      <div className="bg-blue-600 py-16 text-white text-center">
        <h1 className="text-4xl md:text-5xl font-black mb-4">
          تواصل مع الفهود
        </h1>
        <p className="opacity-90 text-lg">
          نحن هنا للإجابة على استفساراتكم بخصوص الانضمام والأنشطة
        </p>
      </div>
      <ContactForm data={formData} />
    </main>
  );
}
