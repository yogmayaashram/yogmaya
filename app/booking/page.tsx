import Link from "next/link";
import { createBooking } from "@/app/booking/actions";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export const runtime = "edge";

const allowedTypes = new Set(["puja", "consultation", "meditation", "other"]);

export default async function BookingPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string; service?: string; name?: string }>;
}) {
  const { error, service, name } = await searchParams;
  const supabase = await createSupabaseServerClient();
  const {
    data: { user },
  } = supabase ? await supabase.auth.getUser() : { data: { user: null } };

  const initialServiceType = service && allowedTypes.has(service) ? service : "puja";
  const initialServiceName = typeof name === "string" ? name.trim().slice(0, 120) : "";

  const errors: Record<string, string> = {
    config: "Supabase सेटअप जरूरी है।",
    validation: "सही जानकारी दें और भविष्य का समय चुनें (कम-से-कम 30 मिनट बाद)।",
    submit: "बुकिंग सेव नहीं हुई। डेटाबेस स्कीमा, समय-स्लॉट या permissions जाँचें।",
  };

  if (!user) {
    return (
      <main className="min-h-screen bg-cream p-8">
        <div className="mx-auto max-w-xl rounded-2xl border border-maroon/10 bg-white p-8 shadow-sm">
          <h1 className="font-serif text-3xl text-maroon">ऑनलाइन पूजा / अपॉइंटमेंट</h1>
          <p className="mt-3 text-sm leading-7 text-ink/70">बुकिंग अनुरोध भेजने के लिए पहले लॉगिन करें।</p>
          <Link
            className="mt-5 inline-block rounded-full bg-maroon px-6 py-3 text-sm font-semibold text-white"
            href="/auth/login?next=/booking"
          >
            लॉगिन करें
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-cream px-4 py-12">
      <div className="mx-auto max-w-2xl rounded-3xl border border-maroon/10 bg-white p-8 shadow-sm">
        <Link href="/dashboard" className="text-sm text-maroon underline">
          ← डैशबोर्ड
        </Link>
        <h1 className="mt-4 font-serif text-4xl text-maroon">ऑनलाइन बुकिंग अनुरोध</h1>
        <p className="mt-3 text-sm leading-7 text-ink/65">
          यह अनुरोध पहले pending रहेगा। ट्रस्ट की पुष्टि के बाद ही समय और मीटिंग लिंक अंतिम माने जाएँ। इस संस्करण में भुगतान या Meet/Zoom लिंक अपने-आप नहीं बनता।
        </p>

        {error && (
          <p role="alert" className="mt-4 rounded-xl bg-red-50 p-3 text-sm text-red-800">
            {errors[error] || "अनुरोध पूरा नहीं हो सका।"}
          </p>
        )}

        <form action={createBooking} className="mt-6 space-y-4">
          <label className="block text-sm font-medium text-ink">
            सेवा प्रकार
            <select
              name="service_type"
              defaultValue={initialServiceType}
              className="mt-1 w-full rounded-xl border border-maroon/20 bg-white p-3"
            >
              <option value="puja">पूजा / अनुष्ठान</option>
              <option value="consultation">ऑनलाइन परामर्श</option>
              <option value="meditation">ध्यान कार्यक्रम</option>
              <option value="other">अन्य</option>
            </select>
          </label>

          <label className="block text-sm font-medium text-ink">
            सेवा का नाम
            <input
              required
              name="service_name"
              defaultValue={initialServiceName}
              placeholder="जैसे संध्या पूजा के लिए परामर्श"
              className="mt-1 w-full rounded-xl border border-maroon/20 p-3"
            />
          </label>

          <label className="block text-sm font-medium text-ink">
            बुकिंग करने वाले का नाम
            <input
              required
              name="attendee_name"
              defaultValue={user.user_metadata?.full_name || ""}
              className="mt-1 w-full rounded-xl border border-maroon/20 p-3"
            />
          </label>

          <label className="block text-sm font-medium text-ink">
            मोबाइल नंबर
            <input
              required
              name="attendee_phone"
              type="tel"
              defaultValue={user.user_metadata?.phone || ""}
              className="mt-1 w-full rounded-xl border border-maroon/20 p-3"
            />
          </label>

          <label className="block text-sm font-medium text-ink">
            पसंदीदा तारीख और समय (भारत समय)
            <input
              required
              name="starts_at"
              type="datetime-local"
              className="mt-1 w-full rounded-xl border border-maroon/20 p-3"
            />
          </label>

          <label className="block text-sm font-medium text-ink">
            अतिरिक्त जानकारी
            <textarea
              name="notes"
              rows={3}
              className="mt-1 w-full rounded-xl border border-maroon/20 p-3"
            />
          </label>

          <button className="w-full rounded-full bg-maroon px-5 py-3.5 font-semibold text-white transition hover:bg-saffron">
            बुकिंग अनुरोध भेजें
          </button>
        </form>
      </div>
    </main>
  );
}
