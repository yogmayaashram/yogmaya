import type { Metadata } from "next";
import Link from "next/link";
import { PRODUCTS } from "@/lib/data";

export const metadata: Metadata = {
  title: "Ayurvedic Shop — Yog Maya Ayurveda",
  description:
    "Explore classical Ayurvedic formulations and herbal remedies from Yog Maya Ashram.",
  alternates: { canonical: "https://yogmaya.net/ayurveda/shop" },
};

export default function ShopPage() {
  return (
    <main className="min-h-screen bg-cream px-5 py-16 text-ink sm:px-8 sm:py-24">
      <div className="mx-auto max-w-6xl">
        <nav className="mb-8 flex flex-wrap items-center justify-between gap-4 text-sm">
          <div className="flex items-center gap-2 text-ink/60">
            <Link href="/" className="hover:text-forest">Home</Link>
            <span>/</span>
            <Link href="/ayurveda" className="hover:text-forest">Ayurveda</Link>
            <span>/</span>
            <span className="font-medium text-forest">Shop</span>
          </div>
          <Link
            href="/booking?service=consultation&name=Ayurvedic%20Consultation"
            className="rounded-full border border-forest/25 bg-white px-4 py-2 text-xs font-semibold text-forest hover:border-forest transition"
          >
            आयुर्वेदिक परामर्श अनुरोध
          </Link>
        </nav>

        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-saffron">
          YOG MAYA AYURVEDA CATALOG
        </p>
        <h1 className="mt-2 font-serif text-4xl text-forest sm:text-5xl">Ayurvedic Shop</h1>
        <p className="mt-3 max-w-2xl text-sm leading-7 text-ink/70">
          पारंपरिक आयुर्वेदिक औषधियों का विवरण देखें। किसी भी औषधि के सेवन से पहले योग्य चिकित्सक से परामर्श अवश्य लें।
        </p>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {PRODUCTS.map((p) => (
            <Link
              key={p.product}
              href={`/ayurveda/shop/${p.category}/${p.product}`}
              className="group rounded-2xl border border-forest/10 bg-white p-6 transition hover:-translate-y-0.5 hover:shadow-xl"
            >
              <div className="mb-4 flex h-40 items-center justify-center rounded-xl bg-cream font-serif text-4xl text-forest/25 group-hover:text-forest/40 transition">
                {p.name[0]}
              </div>
              <p className="text-xs uppercase tracking-wider text-ink/50">{p.category}</p>
              <h2 className="mt-1 font-serif text-xl text-forest">{p.name}</h2>
              <p className="mt-2 font-semibold text-saffron">₹{p.price}</p>
              <p className="mt-3 text-xs font-semibold text-forest">विवरण देखें →</p>
            </Link>
          ))}
        </div>

        <div className="mt-12 flex flex-wrap gap-5 text-sm">
          <Link href="/ayurveda" className="text-forest hover:underline">← Back to Ayurveda</Link>
          <Link href="/" className="text-ink/60 hover:text-forest">Ashram Home</Link>
        </div>
      </div>
    </main>
  );
}
