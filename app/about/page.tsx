import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "ट्रस्ट परिचय | Yog Maya Ashram",
  description:
    "प्रदीपानंद जगदंबा परिवार ट्रस्ट और योग माया आश्रम के उद्देश्य, सेवा क्षेत्रों और मूल्यों की जानकारी।",
};

const pillars = [
  { title: "पूजा एवं वैदिक अनुष्ठान", desc: "श्रद्धा और परंपरा के साथ धार्मिक व संस्कार सेवाओं का मार्गदर्शन।", href: "/puja" },
  { title: "गौसेवा एवं पशुशाला", desc: "गौवंश की देखभाल, पोषण और करुणा आधारित सेवा पहल।", href: "/pashushala" },
  { title: "ध्यान एवं साधना", desc: "आंतरिक शांति, एकाग्रता और संतुलित जीवन के लिए ध्यान मार्गदर्शन।", href: "/meditation" },
  { title: "आयुर्वेद एवं लाइव दर्शन", desc: "पारंपरिक आयुर्वेदिक जानकारी और प्रकाशित लाइव प्रसारण तक पहुँच।", href: "/ayurveda" },
];

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-cream px-5 py-16 text-ink sm:px-8 sm:py-24">
      <div className="mx-auto max-w-6xl">
        <Link href="/" className="text-sm font-medium text-maroon underline hover:text-saffron">
          ← मुख्य पृष्ठ पर वापस जाएँ
        </Link>

        <p className="mt-8 text-xs font-semibold uppercase tracking-[0.22em] text-saffron">
          PRADIPANAND JAGDAMBA PARIVAR TRUST
        </p>
        <h1 className="mt-3 font-serif text-4xl text-maroon sm:text-5xl md:text-6xl">
          श्री जगदम्बा ट्रस्ट एवं योग माया आश्रम
        </h1>
        <p className="mt-6 max-w-3xl text-base leading-8 text-ink/75 sm:text-lg">
          यह मंच आध्यात्मिक साधना, पूजा-अनुष्ठान, गौसेवा, ध्यान, लाइव दर्शन और आयुर्वेदिक जानकारी को एक सुव्यवस्थित व विश्वसनीय माध्यम से साधकों और समाज तक पहुँचाने के लिए समर्पित है।
        </p>

        <div className="mt-12 grid gap-6 sm:grid-cols-2">
          {pillars.map((item) => (
            <Link
              key={item.title}
              href={item.href}
              className="rounded-3xl border border-maroon/10 bg-white p-7 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
            >
              <h2 className="font-serif text-2xl text-maroon">{item.title}</h2>
              <p className="mt-3 text-sm leading-7 text-ink/70">{item.desc}</p>
              <p className="mt-4 text-sm font-semibold text-saffron">विवरण देखें →</p>
            </Link>
          ))}
        </div>

        <div className="mt-12 flex flex-wrap gap-4 rounded-3xl border border-maroon/10 bg-white p-7">
          <Link href="/membership/apply" className="rounded-full bg-maroon px-6 py-3 text-sm font-semibold text-white hover:bg-saffron">
            सदस्यता आवेदन
          </Link>
          <Link href="/contact" className="rounded-full border border-maroon/25 px-6 py-3 text-sm font-semibold text-maroon hover:border-maroon">
            संपर्क करें
          </Link>
        </div>
      </div>
    </main>
  );
}
