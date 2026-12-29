import type { Metadata, Viewport } from "next";
import { Onest } from "next/font/google";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { site } from "@/lib/site";
import "./globals.css";

const onest = Onest({ variable: "--font-onest", subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.title, template: `%s | ${site.name}` },
  description: site.description,
  applicationName: site.name,
  authors: [{ name: site.company }],
  creator: site.company,
  publisher: site.company,
  alternates: { canonical: "./" },
  openGraph: { type: "website", siteName: site.name, title: site.title, description: site.description, url: "./" },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#a9c6ff" };

/** Runs before the first paint, so a remembered dark theme does not flash up light. */
const rememberedTheme = `try{if(localStorage.getItem("theme")==="dark")document.documentElement.dataset.theme="dark"}catch{}`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={onest.variable} data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: rememberedTheme }} />
      </head>
      <body className="font-sans">
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
