import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Yog Maya Ashram | श्री जगदम्बा ट्रस्ट",
    template: "%s | Yog Maya Ashram",
  },
  description:
    "प्रदीपानंद जगदंबा परिवार ट्रस्ट — योग माया आश्रम, पूजा एवं अनुष्ठान, गौसेवा, ध्यान साधना, लाइव आरती और आयुर्वेद मार्गदर्शन।",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="hi">
      <body>{children}</body>
    </html>
  );
}
