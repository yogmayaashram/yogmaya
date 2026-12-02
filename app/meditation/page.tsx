import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Yog Maya Meditation — ध्यान एवं साधना केंद्र",
  description:
    "शांति, मानसिक संतुलन और आंतरिक स्थिरता के लिए मार्गदर्शित ध्यान सत्र, साधना दिनचर्या और कार्यक्रम।",
};

const tracks = [
  {
    step: "01",
    title: "श्वास एवं स्थिरता ध्यान",
    subtitle: "Breath & Grounding",
    desc: "दैनिक तनाव और अशांति को शांत करने के लिए सरल श्वास जागरूकता और आसन स्थिरता।",
  },
  {
    step: "02",
    title: "नाद एवं मंत्र साधना",
    subtitle: "Sound & Mantra Focus",
    desc: "ध्वनि और मंत्र के माध्यम से एकाग्रता व आंतरिक मौन की गहराई में उतरने का अभ्यास।",
  },
  {
    step: "03",
    title: "संध्या शांत चिंतन",
    subtitle: "Evening Reflection",
    desc: "दिनभर की भागदौड़ के बाद आत्म-अवलोकन, कृतज्ञता और विश्राम के लिए मार्गदर्शन।",
  },
];

export default function MeditationHome() {
  return (
    <main className="min-h-screen bg-cream text-ink">
      <header className="sticky top-0 z-50 border-b border-maroon/10 bg-cream/90 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-6">
          <Link href="/meditation" className="font-serif text-2xl text-maroon">
            Yog Maya Meditation
          </Link>
          <nav className="flex items-center gap-5 text-sm">
            <Link href="/meditation/programs" className="font-medium text-maroon hover:text-saffron transition">
              Programs
            </Link>
            <Link href="/live" className="hidden sm:inline hover:text-saffron transition">
              Live Darshan
            </Link>
            <Link href="/booking" className="hidden sm:inline hover:text-saffron transition">
              Book Session
            </Link>
            <Link href="/" className="rounded-full border border-maroon/20 px-3.5 py-1.5 text-xs text-maroon hover:bg-maroon hover:text-white transition">
              Ashram Home
            </Link>
          </nav>
        </div>
      </header>

      <section className="border-b border-maroon/10 bg-gradient-to-b from-cream via-white to-white px-5 py-20 sm:px-8 sm:py-28">
        <div className="mx-auto max-w-4xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-saffron">
            YOG MAYA ASHRAM · SADHANA
          </p>
          <h1 className="mt-4 font-serif text-5xl leading-tight text-maroon sm:text-6xl md:text-7xl">
            Yog Maya Meditation
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-ink/75">
            शांति, संतुलन और आत्म-जागृति के लिए मार्गदर्शित ध्यान सत्र।
          </p>
          <p className="mx-auto mt-2 max-w-2xl text-sm leading-7 text-ink/60">
            Structured guidance for beginners and regular practitioners seeking calm focus, emotional balance, and inner clarity.
          </p>
          <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/meditation/programs"
              className="rounded-full bg-maroon px-8 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-saffron"
            >
              कार्यक्रम देखें →
            </Link>
            <Link
              href="/booking"
              className="rounded-full border border-maroon/25 bg-white px-7 py-3.5 text-sm font-semibold text-maroon transition hover:border-maroon"
            >
              ध्यान सत्र हेतु अनुरोध
            </Link>
          </div>
        </div>
      </section>

      <section className="px-5 py-20 sm:px-8">
        <div className="mx-auto max-w-6xl">
          <div className="mb-10 max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-saffron">PRACTICE PATHWAYS</p>
            <h2 className="mt-2 font-serif text-3xl text-maroon sm:text-4xl">साधना के मुख्य अभ्यास</h2>
            <p className="mt-3 text-sm leading-7 text-ink/70">
              अपनी सुविधा और अनुभव के अनुसार अभ्यास चुनें और उपलब्ध कार्यक्रमों का विवरण देखें।
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {tracks.map((item) => (
              <article key={item.step} className="rounded-3xl border border-maroon/10 bg-white p-7 shadow-sm">
                <span className="font-serif text-3xl text-saffron/70">{item.step}</span>
                <p className="mt-3 text-xs font-semibold uppercase tracking-wider text-ink/50">{item.subtitle}</p>
                <h3 className="mt-1 font-serif text-2xl text-maroon">{item.title}</h3>
                <p className="mt-3 text-sm leading-7 text-ink/70">{item.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <footer className="bg-maroon px-6 py-10 text-center text-sm text-cream/85">
        <p>© {new Date().getFullYear()} Yog Maya Meditation · Pradipanand Jagdamba Parivar Trust</p>
      </footer>
    </main>
  );
}
