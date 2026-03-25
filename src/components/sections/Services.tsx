export default function Services({ title, services }: any) {
  if (!services) return null;
  return (
    <section className="py-20 bg-slate-50">
      <div className="container mx-auto px-6 text-right" dir="rtl">
        <h2 className="text-3xl font-black mb-12">{title}</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((service: any) => (
            <div
              key={service._key}
              className="p-8 bg-white rounded-3xl shadow-sm border-t-4 border-blue-600"
            >
              <h3 className="text-2xl font-bold mb-4">{service.title}</h3>
              <p className="text-slate-600 leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
