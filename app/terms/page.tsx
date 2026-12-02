import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "सेवा की शर्तें | Yog Maya Ashram",
  description: "योग माया आश्रम और श्री जगदम्बा ट्रस्ट वेबसाइट के उपयोग की शर्तें।",
};

export default function TermsPage() {
  return (
    <main className="min-h-screen bg-cream px-5 py-16 text-ink">
      <article className="mx-auto max-w-3xl rounded-3xl border border-maroon/10 bg-white p-8 shadow-sm sm:p-10">
        <Link href="/" className="text-sm text-maroon underline">
          ← मुख्य वेबसाइट
        </Link>
        <h1 className="mt-5 font-serif text-4xl text-maroon">सेवा की शर्तें</h1>
        <p className="mt-4 text-sm text-ink/60">
          यह प्रारंभिक टेम्पलेट है, अंतिम कानूनी दस्तावेज़ नहीं। ट्रस्ट की विधिक/वित्तीय समीक्षा के बाद ही इसे लागू करें।
        </p>

        <h2 className="mt-8 font-serif text-2xl text-maroon">अकाउंट और सदस्यता</h2>
        <p className="mt-2 leading-7">
          उपयोगकर्ता सही जानकारी देने और अपने लॉगिन विवरण सुरक्षित रखने के लिए जिम्मेदार हैं। सामान्य सदस्यता, ट्रस्ट आवेदन और वैधानिक पदाधिकारी नियुक्ति अलग प्रक्रियाएँ हैं। आवेदन या भुगतान से अपने-आप ट्रस्टी का दर्जा या प्रशासनिक अधिकार नहीं मिलता।
        </p>

        <h2 className="mt-6 font-serif text-2xl text-maroon">बुकिंग और भुगतान</h2>
        <p className="mt-2 leading-7">
          बुकिंग अनुरोध तब तक अंतिम नहीं है जब तक ट्रस्ट द्वारा पुष्टि न हो। भुगतान, रद्दीकरण, रिफंड, रसीद और सेवा-विशिष्ट शर्तें सक्रिय करने से पहले स्पष्ट रूप से प्रकाशित करनी होंगी। अभी इस रिपॉजिटरी में वास्तविक भुगतान गेटवे सक्रिय नहीं है।
        </p>

        <h2 className="mt-6 font-serif text-2xl text-maroon">लाइव सामग्री और बाहरी सेवाएँ</h2>
        <p className="mt-2 leading-7">
          YouTube, Google Meet और Zoom जैसी सेवाओं की उपलब्धता उनके अपने नियमों पर निर्भर है। किसी लाइव लिंक की उपलब्धता की गारंटी नहीं दी जाती।
        </p>

        <h2 className="mt-6 font-serif text-2xl text-maroon">संपर्क</h2>
        <p className="mt-2 leading-7">
          वेबसाइट लाइव करने से पहले ट्रस्ट का सत्यापित डाक पता, ईमेल और शिकायत निवारण संपर्क प्रकाशित करें।
        </p>

        <div className="mt-10 flex flex-wrap gap-5 border-t border-maroon/10 pt-6 text-sm">
          <Link href="/privacy" className="text-maroon underline">गोपनीयता नीति</Link>
          <Link href="/contact" className="text-maroon underline">संपर्क करें</Link>
          <Link href="/donate" className="text-maroon underline">दान एवं पारदर्शिता</Link>
        </div>
      </article>
    </main>
  );
}
