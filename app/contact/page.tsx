import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "संपर्क करें | Yog Maya Ashram",
  description:
    "योग माया आश्रम और श्री जगदम्बा ट्रस्ट से पूजा, सदस्यता, सेवा सहयोग या सामान्य जानकारी के लिए संपर्क करें।",
};

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-cream px-5 py-16 text-ink sm:px-8 sm:py-24">
      <div className="mx-auto max-w-4xl">
        <Link href="/" className="text-sm font-medium text-maroon underline hover:text-saffron">
          ← मुख्य पृष्ठ पर वापस जाएँ
        </Link>

        <div className="mt-8 rounded-3xl border border-maroon/10 bg-white p-8 shadow-lg sm:p-10">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-saffron">
            CONTACT &amp; SUPPORT
          </p>
          <h1 className="mt-3 font-serif text-4xl text-maroon sm:text-5xl">संपर्क एवं सहायता</h1>
          <p className="mt-4 text-base leading-8 text-ink/70">
            पूजा बुकिंग, ध्यान सत्र, सदस्यता आवेदन या ट्रस्ट की सेवाओं से जुड़ी किसी भी अधिकृत जानकारी के लिए नीचे दिए गए माध्यमों का उपयोग करें।
          </p>

          <div className="mt-8 grid gap-5 sm:grid-cols-2">
            <div className="rounded-2xl border border-maroon/10 bg-cream p-5">
              <h2 className="font-serif text-xl text-maroon">आश्रम व ट्रस्ट</h2>
              <p className="mt-2 text-sm leading-7 text-ink/70">
                प्रदीपानंद जगदंबा परिवार ट्रस्ट · योग माया आश्रम
              </p>
            </div>
            <div className="rounded-2xl border border-maroon/10 bg-cream p-5">
              <h2 className="font-serif text-xl text-maroon">ऑनलाइन सेवाएँ</h2>
              <p className="mt-2 text-sm leading-7 text-ink/70">
                अनुरोध व आवेदन की स्थिति के लिए{" "}
                <Link href="/dashboard" className="font-semibold text-maroon underline">
                  सदस्य डैशबोर्ड
                </Link>{" "}
                देखें।
              </p>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/booking" className="rounded-full bg-maroon px-6 py-3 text-sm font-semibold text-white hover:bg-saffron">
              बुकिंग अनुरोध
            </Link>
            <Link href="/membership/apply" className="rounded-full border border-maroon/25 px-6 py-3 text-sm font-semibold text-maroon hover:border-maroon">
              सदस्यता आवेदन
            </Link>
            <Link href="/donate" className="rounded-full border border-maroon/25 px-6 py-3 text-sm font-semibold text-maroon hover:border-maroon">
              दान विवरण
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
