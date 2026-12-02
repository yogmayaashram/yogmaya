import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "दान एवं सेवा सहयोग | Yog Maya Ashram",
  description:
    "योग माया आश्रम और श्री जगदम्बा ट्रस्ट की सेवाओं में सहयोग करने से पहले आधिकारिक विवरण व नियम पढ़ें।",
};

const areas = [
  { title: "गौसेवा एवं पशुशाला", desc: "चारा, आवास और गौवंश की देखभाल से जुड़ी सेवाएँ।" },
  { title: "पूजा, आरती एवं आश्रम संचालन", desc: "दैनिक आध्यात्मिक गतिविधियों और आश्रम व्यवस्था का समर्थन।" },
  { title: "ध्यान एवं साधना मार्गदर्शन", desc: "साधकों के लिए शांत वातावरण और अभ्यास अवसर।" },
];

export default function DonatePage() {
  return (
    <main className="min-h-screen bg-cream px-5 py-16 text-ink sm:px-8 sm:py-24">
      <div className="mx-auto max-w-4xl">
        <Link href="/" className="inline-flex items-center gap-2 text-sm text-maroon hover:text-saffron">
          ← मुख्य वेबसाइट पर वापस जाएँ
        </Link>

        <div className="mt-8 rounded-3xl border border-maroon/10 bg-white p-8 shadow-xl sm:p-10">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-saffron">
            SEVA &amp; TRANSPARENCY
          </p>
          <h1 className="mt-3 font-serif text-4xl text-maroon sm:text-5xl">दान एवं सेवा सहयोग</h1>
          <p className="mt-4 max-w-2xl text-base leading-8 text-ink/70">
            आपका सहयोग आश्रम की सेवाओं, गौसेवा और आध्यात्मिक गतिविधियों को सशक्त बनाता है। किसी भी भुगतान से पहले आधिकारिक विवरण की पुष्टि अवश्य करें।
          </p>

          <div className="mt-8 rounded-2xl border border-maroon/10 bg-cream p-6">
            <p className="text-xs font-semibold uppercase tracking-wider text-ink/55">
              आधिकारिक UPI ID / बैंक विवरण
            </p>
            <p className="mt-2 font-mono text-lg font-semibold text-maroon select-all">
              UPI / बैंक विवरण शीघ्र उपलब्ध होंगे
            </p>
          </div>

          <div className="mt-6 rounded-2xl border border-amber-300 bg-amber-50 p-4 text-sm leading-relaxed text-amber-900">
            ऑनलाइन भुगतान गेटवे अभी सक्रिय नहीं है। कृपया सत्यापित ट्रस्ट भुगतान विवरण प्रकाशित होने तक इस पेज से किसी अनधिकृत लिंक या संदेश के माध्यम से भुगतान न करें।
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {areas.map((a) => (
              <div key={a.title} className="rounded-2xl border border-maroon/10 bg-cream/50 p-4">
                <h2 className="font-serif text-lg text-maroon">{a.title}</h2>
                <p className="mt-1.5 text-xs leading-6 text-ink/65">{a.desc}</p>
              </div>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-maroon/10 pt-6 text-sm">
            <div className="flex flex-wrap gap-4">
              <Link href="/contact" className="font-semibold text-maroon underline hover:text-saffron">
                संपर्क व सत्यापन
              </Link>
              <Link href="/terms" className="text-ink/65 underline hover:text-maroon">
                नियम एवं शर्तें
              </Link>
              <Link href="/privacy" className="text-ink/65 underline hover:text-maroon">
                गोपनीयता नीति
              </Link>
            </div>
            <Link href="/" className="text-ink/55 hover:text-saffron">
              ← Back to Home
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
