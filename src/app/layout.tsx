import type { Metadata, Viewport } from "next";
import { Fraunces, Nunito_Sans } from "next/font/google";

import { siteContent } from "@/lib/content/SiteContent";

import "./globals.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  style: ["normal", "italic"],
  axes: ["opsz"],
  variable: "--font-fraunces",
});

const nunitoSans = Nunito_Sans({
  subsets: ["latin"],
  axes: ["opsz"],
  variable: "--font-nunito-sans",
});

const { site } = siteContent;

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: site.title,
  description: site.description,
  openGraph: {
    type: "website",
    title: site.shareTitle,
    description: site.shareDescription,
    images: [site.shareImage],
  },
  icons: {
    icon: [{ url: site.favicon, type: "image/webp", sizes: "192x192" }],
    apple: [{ url: site.appleIcon, sizes: "180x180" }],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: site.themeColor,
};

/* Tanpa JavaScript: semua daftar outlet tampil berurutan, tombol ‹ disembunyikan. */
const NO_SCRIPT_CSS =
  "[data-view]{display:block!important}[data-view]+[data-view]{margin-top:28px}[data-view-back]{display:none!important}";

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="id" className={`${fraunces.variable} ${nunitoSans.variable}`}>
      <head>
        <noscript>
          <style>{NO_SCRIPT_CSS}</style>
        </noscript>
      </head>
      <body className="m-0 min-h-dvh bg-page font-sans leading-[normal] text-ink antialiased min-[520px]:[background:radial-gradient(1200px_600px_at_50%_-10%,#fff6e6_0%,transparent_60%),#f4ddb6]">
        {children}
      </body>
    </html>
  );
}
