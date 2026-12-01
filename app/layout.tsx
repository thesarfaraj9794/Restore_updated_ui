import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Instrument_Serif } from "next/font/google";
import "./globals.css";
import Preloader from "@/components/Preloader";
import SmoothScroll from "@/components/providers/SmoothScroll";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const geist = Geist({ variable: "--font-geist", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });
const instrument = Instrument_Serif({
  variable: "--font-instrument",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://restorehealthservices.in"),
  title: {
    default: "RESTORE — Healthcare membership for Indian families",
    template: "%s · RESTORE",
  },
  description:
    "Doctors on call, diagnostics at home, medicines at your door and financial cover when life turns — one annual membership from Restore Health Services.",
  openGraph: {
    type: "website",
    siteName: "Restore Health Services",
    locale: "en_IN",
  },
};

export const viewport: Viewport = {
  themeColor: "#0a1d15",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-IN" className={`${geist.variable} ${geistMono.variable} ${instrument.variable}`} suppressHydrationWarning>
      <head>
        {/* Mark JS as available before paint so reveal styles only apply when they can be undone */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body className="min-h-dvh bg-paper">
        <a
          href="#main"
          className="sr-only z-[200] rounded-full bg-ink px-4 py-2 text-ivory focus:not-sr-only focus:fixed focus:top-4 focus:left-4"
        >
          Skip to content
        </a>
        <Preloader />
        <SmoothScroll />
        <Header />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
