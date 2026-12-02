import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "गोपनीयता नीति | Yog Maya Ashram",
  description: "योग माया आश्रम और श्री जगदम्बा ट्रस्ट की वेबसाइट गोपनीयता सूचना।",
};

export default function PrivacyPage() {
  return (
    <main className="min-h-screen bg-cream px-5 py-16 text-ink">
      <article className="mx-auto max-w-3xl rounded-3xl border border-maroon/10 bg-white p-8 shadow-sm sm:p-10">
        <Link href="/" className="text-sm text-maroon underline">
          ← मुख्य वेबसाइट
        </Link>
        <h1 className="mt-5 font-serif text-4xl text-maroon">गोपनीयता नीति</h1>
        <p className="mt-4 text-sm text-ink/60">
          यह प्रारंभिक टेम्पलेट है। लाइव करने से पहले ट्रस्ट के वास्तविक संपर्क, डेटा नियंत्रक विवरण और लागू कानूनी आवश्यकताओं के अनुसार इसकी समीक्षा करें।
        </p>

        <h2 className="mt-8 font-serif text-2xl text-maroon">हम कौन-सा डेटा लेते हैं</h2>
        <p className="mt-2 leading-7">
          अकाउंट, सदस्यता या बुकिंग की सुविधा इस्तेमाल करने पर नाम, ईमेल, मोबाइल नंबर, आवेदन विवरण और बुकिंग की जानकारी जमा हो सकती है। भुगतान सेवा चालू होने पर भुगतान प्रदाता के माध्यम से लेन-देन की जानकारी संसाधित हो सकती है। कार्ड या बैंक के गोपनीय विवरण इस वेबसाइट में स्वयं संग्रहित नहीं किए जाने चाहिए।
        </p>

        <h2 className="mt-6 font-serif text-2xl text-maroon">डेटा का उपयोग</h2>
        <p className="mt-2 leading-7">
          डेटा का उपयोग अकाउंट सुरक्षा, सदस्यता समीक्षा, बुकिंग प्रबंधन, सेवा संदेश और कानूनी/वित्तीय रिकॉर्ड के लिए किया जाएगा। इसे केवल अधिकृत भूमिकाओं और आवश्यक सेवा प्रदाताओं तक सीमित रखा जाना चाहिए।
        </p>

        <h2 className="mt-6 font-serif text-2xl text-maroon">आपके अधिकार और संपर्क</h2>
        <p className="mt-2 leading-7">
          डेटा सुधार, पहुँच या हटाने के अनुरोध के लिए ट्रस्ट का सत्यापित संपर्क विवरण यहाँ प्रकाशित करें। वास्तविक retention अवधि, सुरक्षा उपाय और शिकायत प्रक्रिया लॉन्च से पहले निर्धारित करें।
        </p>

        <div className="mt-10 flex flex-wrap gap-5 border-t border-maroon/10 pt-6 text-sm">
          <Link href="/terms" className="text-maroon underline">नियम एवं शर्तें</Link>
          <Link href="/contact" className="text-maroon underline">संपर्क करें</Link>
          <Link href="/donate" className="text-maroon underline">दान एवं पारदर्शिता</Link>
        </div>
      </article>
    </main>
  );
}
