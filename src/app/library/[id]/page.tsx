import { libraries } from "@/lib/libraryData";
import { notFound } from "next/navigation";

export default function LibraryPage({ params }: { params: { id: string } }) {
  const library = libraries.find((l) => l.id === params.id);
  if (!library) notFound();

  return (
    <div className="p-20 bg-cream min-h-screen text-navy">
      <h1 className="text-6xl font-display mb-4">{library.name}</h1>
      <p className="text-xl mb-8">{library.address}</p>
      <div className="bg-white p-10 rounded-3xl shadow-xl">
        <h2 className="text-2xl font-bold mb-4">Activity Stats</h2>
        <p>
          Current Downloads:{" "}
          <span className="text-gold font-bold">{library.checkouts}</span>
        </p>
      </div>
    </div>
  );
}
