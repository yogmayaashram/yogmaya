import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "ध्यान कार्यक्रम | Yog Maya Meditation",
  description:
    "मार्गदर्शित ध्यान सत्र, दैनिक साधना और आश्रम कार्यक्रमों का विवरण व बुकिंग अनुरोध।",
};

const programs = [
  {
    code: "01",
    name: "प्रातःकालीन श्वास एवं ध्यान सत्र",
    timing: "प्रातः साधना समय (आश्रम सूचना अनुसार)",
    level: "नए एवं नियमित साधकों के लिए",
    summary: "दिन की शांत शुरुआत के लिए श्वास लय, आसन स्थिरता और आंतरिक मौन का अभ्यास।",
  },
  {
    code: "02",
    name: "मंत्र एवं एकाग्रता साधना",
    timing: "निर्धारित सत्र अनुसार",
    level: "अभ्यासियों के लिए",
    summary: "मन की चंचलता को शांत कर ध्यान की गहराई और स्थिरता बढ़ाने का मार्गदर्शित सत्र।",
  },
  {
    code: "03",
    name: "संध्या शांत चिंतन एवं विश्राम",
    timing: "संध्या समय",
    level: "सभी के लिए सुलभ",
    summary: "दिनभर की व्यस्तता के बाद मानसिक विश्राम, कृतज्ञता और संतुलन के लिए निर्देशित अभ्यास।",
  },
];

export default function MeditationProgramsPage() {
  return (
    <main className="min-h-screen bg-cream px-5 py-16 text-ink sm:px-8 sm:py-24">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <Link href="/meditation" className="text-sm font-medium text-maroon underline hover:text-saffron">
            ← ध्यान केंद्र पर वापस जाएँ
          </Link>
          <Link href="/" className="text-sm text-ink/65 hover:text-maroon">
            मुख्य आश्रम पृष्ठ
          </Link>
        </div>

        <p className="mt-8 text-xs font-semibold uppercase tracking-[0.22em] text-saffron">
          YOG MAYA MEDITATION PROGRAMS
        </p>
        <h1 className="mt-3 font-serif text-4xl text-maroon sm:text-5xl">ध्यान एवं साधना कार्यक्रम</h1>
        <p className="mt-4 max-w-2xl text-base leading-8 text-ink/70">
          अपनी साधना आवश्यकता के अनुसार कार्यक्रम चुनें और सत्र के लिए बुकिंग अनुरोध भेजें। अंतिम समय और उपलब्धता की पुष्टि ट्रस्ट द्वारा की जाएगी।
        </p>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {programs.map((prog) => (
            <article key={prog.code} className="flex flex-col rounded-3xl border border-maroon/10 bg-white p-7 shadow-sm">
              <span className="font-serif text-3xl text-saffron/75">{prog.code}</span>
              <h2 className="mt-3 font-serif text-2xl text-maroon">{prog.name}</h2>
              <p className="mt-2 text-xs font-semibold text-saffron">{prog.level}</p>
              <p className="mt-1 text-xs text-ink/55">{prog.timing}</p>
              <p className="mt-4 flex-1 text-sm leading-7 text-ink/70">{prog.summary}</p>
              <Link
                href={`/booking?service=meditation&name=${encodeURIComponent(prog.name)}`}
                className="mt-6 inline-flex items-center justify-center rounded-full bg-maroon px-5 py-3 text-sm font-semibold text-white transition hover:bg-saffron"
              >
                सत्र के लिए अनुरोध करें →
              </Link>
            </article>
          ))}
        </div>
      </div>
    </main>
  );
}
