import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://arishaqamar.com";

const title =
  "Arisha Qamar — Software Engineer & Computer Science Instructor";
const description =
  "Arisha Qamar is a Software Engineering graduate and Computer Science Instructor passionate about technology, programming, and empowering the next generation through quality education.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: title,
    template: "%s | Arisha Qamar",
  },
  description,
  keywords: [
    "Arisha Qamar",
    "software engineer portfolio",
    "computer science instructor",
    "computer science teacher",
    "programming educator",
    "software engineering graduate",
    "IT instructor",
    "portfolio",
  ],
  authors: [{ name: "Arisha Qamar" }],
  creator: "Arisha Qamar",
  publisher: "Arisha Qamar",
  applicationName: "Arisha Qamar",
  alternates: { canonical: "/" },
  openGraph: {
    title,
    description,
    url: siteUrl,
    siteName: "Arisha Qamar",
    locale: "en_US",
    type: "profile",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
  robots: {
    index: true,
    follow: true,
  },
  category: "education",
};

export const viewport: Viewport = {
  themeColor: "#fff8f5",
  width: "device-width",
  initialScale: 1,
  colorScheme: "light",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${cormorant.variable} ${inter.variable}`}>
      <body className="min-h-screen bg-cream font-sans text-charcoal antialiased">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-plum focus:px-5 focus:py-3 focus:text-[10px] focus:font-semibold focus:uppercase focus:tracking-[0.18em] focus:text-cream"
        >
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
