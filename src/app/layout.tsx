import type { Metadata } from "next";
import { Noto_Sans_Sinhala, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

const sinhala = Noto_Sans_Sinhala({
  subsets: ["sinhala"],
  variable: "--font-noto-sinhala",
  display: "swap",
});

const title = "YMBA FutureGen | ගෙදරදීම ශිෂ්‍යත්වයට සූදානම් වෙමු";
const description =
  "Google Gemini සහ FutureGen මඟපෙන්වීම සමඟ ඔබේ දරුවාට පුහුණු ප්‍රශ්න පත්‍ර සාදන්න.";

export const metadata: Metadata = {
  // Set NEXT_PUBLIC_SITE_URL in Vercel so share images get a full URL
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"
  ),
  title,
  description,
  openGraph: {
    title,
    description,
    type: "website",
    locale: "si_LK",
    images: [
      {
        url: "/images/og-image.png",
        width: 1200,
        height: 630,
        alt: "YMBA FutureGen Grade 5 Scholarship Preparation",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/images/og-image.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="si" className={`${jakarta.variable} ${sinhala.variable}`}>
      <body className="antialiased">{children}</body>
    </html>
  );
}