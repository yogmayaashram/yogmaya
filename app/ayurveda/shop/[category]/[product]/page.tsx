import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PRODUCTS } from "@/lib/data";

export async function generateStaticParams() {
  return PRODUCTS.map((p) => ({ category: p.category, product: p.product }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string; product: string }>;
}): Promise<Metadata> {
  const { product } = await params;
  const p = PRODUCTS.find((x) => x.product === product);
  if (!p) return {};
  return {
    title: `${p.name} — ₹${p.price} | Yog Maya Ayurveda`,
    description: p.description,
    alternates: { canonical: `https://yogmaya.net/ayurveda/shop/${p.category}/${p.product}` },
  };
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ category: string; product: string }>;
}) {
  const { product } = await params;
  const p = PRODUCTS.find((x) => x.product === product);
  if (!p) notFound();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: p.name,
    description: p.description,
    offers: {
      "@type": "Offer",
      price: p.price,
      priceCurrency: "INR",
      availability: "https://schema.org/InStock",
    },
  };

  const related = PRODUCTS.filter((x) => x.category === p.category && x.product !== p.product).slice(0, 4);

  return (
    <main className="mx-auto max-w-5xl px-6 py-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\u003c") }}
      />
      <nav className="mb-6 flex flex-wrap items-center gap-2 text-sm text-ink/50">
        <Link href="/" className="hover:text-forest">Home</Link>
        <span>/</span>
        <Link href="/ayurveda" className="hover:text-forest">Ayurveda</Link>
        <span>/</span>
        <Link href="/ayurveda/shop" className="hover:text-forest">Shop</Link>
        <span>/</span>
        <span className="text-ink">{p.name}</span>
      </nav>

      <div className="grid gap-12 md:grid-cols-2">
        <div className="flex aspect-square items-center justify-center rounded-3xl border border-forest/10 bg-gradient-to-br from-cream to-white font-serif text-6xl text-forest/20">
          {p.name[0]}
        </div>
        <div>
          <h1 className="font-serif text-4xl text-forest">{p.name}</h1>
          <p className="mt-3 text-2xl font-semibold text-saffron">₹{p.price}</p>
          <p className="mt-6 leading-relaxed text-ink/70">{p.description}</p>

          <p className="mt-8 rounded-xl border border-amber-300 bg-amber-50 p-4 text-sm leading-relaxed text-amber-900">
            ऑनलाइन ऑर्डर और भुगतान अभी सक्रिय नहीं हैं। खरीदारी उपलब्ध होने से पहले उत्पाद की कीमत, स्टॉक, लाइसेंस/लेबल, शिपिंग और रिटर्न नीति सत्यापित की जाएगी।
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href={`/booking?service=consultation&name=${encodeURIComponent(`Ayurvedic Consultation: ${p.name}`)}`}
              className="rounded-full bg-forest px-6 py-3 text-sm font-semibold text-white transition hover:bg-saffron"
            >
              परामर्श हेतु अनुरोध करें
            </Link>
            <Link
              href="/ayurveda/shop"
              className="rounded-full border border-forest/20 px-6 py-3 text-sm font-semibold text-forest hover:border-forest"
            >
              सभी औषधियाँ देखें
            </Link>
          </div>

          <div className="mt-10 border-t border-forest/10 pt-6">
            <h2 className="mb-3 font-serif text-lg text-forest">Benefits &amp; Label Verification</h2>
            <p className="text-sm leading-relaxed text-ink/70">
              Final ingredients, directions, cautions, manufacturer details, applicable licence information, stock, shipping fees and return terms must be verified from the actual product label and fulfilment policy before online sales are enabled.
            </p>
          </div>
        </div>
      </div>

      {related.length > 0 && (
        <section className="mt-20">
          <h2 className="mb-6 font-serif text-2xl text-forest">Related Products</h2>
          <div className="grid gap-4 md:grid-cols-4">
            {related.map((r) => (
              <Link
                key={r.product}
                href={`/ayurveda/shop/${r.category}/${r.product}`}
                className="rounded-2xl border border-forest/10 p-4 transition hover:shadow-lg"
              >
                <div className="mb-3 flex aspect-square items-center justify-center rounded-xl bg-cream font-serif text-4xl text-forest/20">
                  {r.name[0]}
                </div>
                <p className="text-sm font-medium text-forest">{r.name}</p>
                <p className="text-sm text-saffron">₹{r.price}</p>
              </Link>
            ))}
          </div>
        </section>
      )}
    </main>
  );
}
