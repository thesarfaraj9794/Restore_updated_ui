import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import Preloader from "@/components/Preloader";
import SmoothScroll from "@/components/providers/SmoothScroll";
import MotionEffects from "@/components/providers/MotionEffects";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FloatingActions from "@/components/FloatingActions";

const jakarta = Plus_Jakarta_Sans({ variable: "--font-jakarta", subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL("https://restorehealthservices.in"),
  title: {
    default: "Restore Health Services — Your Partner in Better Health",
    template: "%s · Restore Health Services",
  },
  description:
    "Doctor consultations, blood tests at home, doorstep medicines, Hospicash and personal accident cover — annual health plans for individuals and families across India.",
  openGraph: { type: "website", siteName: "Restore Health Services", locale: "en_IN" },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#0a1510" },
  ],
};

// Runs before paint: JS flag for reveal animations + saved theme (avoids a light/dark flash)
const boot = `(function(){var d=document.documentElement;d.classList.add('js');try{if(localStorage.getItem('theme')==='dark')d.classList.add('dark')}catch(e){}})()`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-IN" className={jakarta.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: boot }} />
      </head>
      <body className="min-h-dvh bg-bg text-fg">
        <a href="#main" className="sr-only z-[200] rounded-full bg-brand px-4 py-2 text-white focus:not-sr-only focus:fixed focus:top-4 focus:left-4">
          Skip to content
        </a>
        <Preloader />
        <SmoothScroll />
        <MotionEffects />
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <FloatingActions />
      </body>
    </html>
  );
}
