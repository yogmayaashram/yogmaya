import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PROBLEMS, PRODUCTS } from "@/lib/data";

export async function generateStaticParams() {
  return PROBLEMS.map((x) => ({ problem: x.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ problem: string }>;
}): Promise<Metadata> {
  const { problem } = await params;
  const x = PROBLEMS.find((y) => y.slug === problem);
  if (!x) return {};
  return {
    title: `Ayurvedic Medicine for ${x.label} — Yog Maya Ayurveda`,
    description: `Traditional Ayurvedic remedies for ${x.label} from Yog Maya Ashram.`,
    alternates: { canonical: `https://yogmaya.net/ayurveda/ayurvedic-medicine-for/${x.slug}` },
  };
}

export default async function ProblemPage({
  params,
}: {
  params: Promise<{ problem: string }>;
}) {
  const { problem } = await params;
  const x = PROBLEMS.find((y) => y.slug === problem);
  if (!x) notFound();
  const matches = PRODUCTS.filter((p) => p.category === problem);

  return (
    <main className="mx-auto max-w-4xl px-6 py-16">
      <nav className="mb-6 flex flex-wrap items-center gap-2 text-sm text-ink/55">
        <Link href="/" className="hover:text-forest">Home</Link>
        <span>/</span>
        <Link href="/ayurveda" className="hover:text-forest">Ayurveda</Link>
        <span>/</span>
        <span className="text-ink">{x.label}</span>
      </nav>

      <h1 className="font-serif text-4xl text-forest">Ayurvedic Medicine for {x.label}</h1>
      <p className="mt-6 leading-relaxed text-ink/70">{x.description}</p>

      <section className="mt-12">
        <h2 className="mb-6 font-serif text-2xl text-forest">Recommended Formulations</h2>
        {matches.length === 0 ? (
          <p className="text-ink/60">Coming soon.</p>
        ) : (
          <div className="grid gap-4 md:grid-cols-2">
            {matches.map((p) => (
              <Link
                key={p.product}
                href={`/ayurveda/shop/${p.category}/${p.product}`}
                className="rounded-2xl border border-forest/10 p-6 transition hover:shadow-lg"
              >
                <p className="font-serif text-xl text-forest">{p.name}</p>
                <p className="mt-1 font-semibold text-saffron">₹{p.price}</p>
                <p className="mt-3 text-xs font-semibold text-forest">विवरण देखें →</p>
              </Link>
            ))}
          </div>
        )}
      </section>

      <div className="mt-12 flex flex-wrap gap-4 border-t border-forest/10 pt-6 text-sm">
        <Link href="/ayurveda/shop" className="font-semibold text-forest underline">
          सभी उत्पाद देखें
        </Link>
        <Link
          href={`/booking?service=consultation&name=${encodeURIComponent(`Consultation: ${x.label}`)}`}
          className="text-saffron underline"
        >
          परामर्श अनुरोध करें
        </Link>
      </div>
    </main>
  );
}
