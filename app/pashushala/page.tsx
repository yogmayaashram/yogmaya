import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "गौसेवा एवं पशुशाला | Yog Maya Ashram",
  description:
    "गौ माता की सेवा, पोषण और गौ-आधारित आध्यात्मिक व प्राकृतिक जीवनशैली से जुड़ें।",
};

const sevaPillars = [
  {
    num: "01",
    title: "पोषण एवं चारा सहयोग",
    desc: "गौवंश के लिए संतुलित चारा, जल और नियमित देखभाल की व्यवस्था में सहयोग।",
  },
  {
    num: "02",
    title: "स्वास्थ्य एवं आश्रय",
    desc: "स्वच्छ आवास, मौसमी सुरक्षा और आवश्यकतानुसार पशु-चिकित्सा देखरेख।",
  },
  {
    num: "03",
    title: "गौ-आधारित संस्कार",
    desc: "परंपरा, करुणा और प्रकृति के प्रति जिम्मेदारी को जीवन में उतारने का माध्यम।",
  },
];

export default function PashushalaPage() {
  return (
    <main className="min-h-screen bg-cream text-ink">
      <section className="border-b border-maroon/10 bg-gradient-to-b from-cream to-white px-5 py-16 sm:px-8 sm:py-24">
        <div className="mx-auto max-w-6xl">
          <Link href="/" className="inline-flex items-center gap-2 text-sm text-maroon transition hover:text-saffron">
            <span aria-hidden="true">←</span> मुख्य वेबसाइट पर वापस जाएँ
          </Link>

          <div className="mt-10 grid items-center gap-10 lg:grid-cols-[1.25fr_.75fr]">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-saffron">
                GAU SEVA · PASHUSHALA
              </p>
              <h1 className="mt-4 font-serif text-4xl leading-tight text-maroon sm:text-5xl lg:text-6xl">
                गौसेवा एवं पशुशाला
              </h1>
              <p className="mt-6 text-base leading-8 text-ink/75 sm:text-lg">
                गौ माता की सेवा और देखभाल। आश्रम में करुणा, सेवा और गौ-आधारित जीवनशैली को बढ़ावा देने का प्रयास।
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <Link
                  href="/donate"
                  className="rounded-full bg-maroon px-7 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-saffron"
                >
                  गौसेवा के लिए सहयोग विवरण देखें →
                </Link>
                <Link
                  href="/contact"
                  className="rounded-full border border-maroon/25 bg-white px-6 py-3.5 text-sm font-semibold text-maroon transition hover:border-maroon"
                >
                  ट्रस्ट से संपर्क करें
                </Link>
              </div>
            </div>

            <div className="rounded-3xl border border-maroon/15 bg-gradient-to-br from-[#fff5df] to-[#f2dec0] p-8 text-center shadow-sm">
              <div className="mx-auto grid h-20 w-20 place-items-center rounded-full border border-maroon/25 bg-white/80 font-serif text-4xl text-maroon">
                ॐ
              </div>
              <p className="mt-6 text-xs font-semibold uppercase tracking-[0.2em] text-saffron">
                KARUNA &amp; SEVA
              </p>
              <h2 className="mt-2 font-serif text-2xl text-maroon">सेवा ही साधना का रूप</h2>
              <p className="mt-3 text-sm leading-7 text-ink/70">
                किसी भी सहयोग या दान से पहले पृष्ठ पर दिए गए सत्यापन और पारदर्शिता निर्देश अवश्य पढ़ें।
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="px-5 py-16 sm:px-8">
        <div className="mx-auto grid max-w-6xl gap-6 md:grid-cols-3">
          {sevaPillars.map((p) => (
            <article key={p.num} className="rounded-3xl border border-maroon/10 bg-white p-7 shadow-sm">
              <span className="font-serif text-3xl text-saffron/75">{p.num}</span>
              <h2 className="mt-3 font-serif text-2xl text-maroon">{p.title}</h2>
              <p className="mt-3 text-sm leading-7 text-ink/70">{p.desc}</p>
            </article>
          ))}
        </div>
      </section>

      <footer className="border-t border-maroon/10 bg-white px-6 py-8 text-center text-sm text-ink/65">
        <p>© {new Date().getFullYear()} Yog Maya Ashram · Pradipanand Jagdamba Parivar Trust</p>
      </footer>
    </main>
  );
}
