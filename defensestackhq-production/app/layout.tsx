import type { Metadata } from "next";
import Script from "next/script";
import { Banner, CompareBar, Footer, Header } from "@/components/SiteChrome";
import { SITE_URL } from "@/lib/data";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  applicationName: "DefenseStack",
  authors: [{ name: "Jared X." }],
  icons: {
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
  manifest: "/manifest.webmanifest",
};

export const viewport = {
  themeColor: "#1f1f1f",
  width: "device-width",
  initialScale: 1,
};

const organization = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": `${SITE_URL}/#org`,
  name: "DefenseStack",
  url: `${SITE_URL}/`,
  logo: `${SITE_URL}/icon-512.png`,
  email: "defensestack@agentmail.to",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organization) }} />
        <Header />
        <Banner />
        {children}
        <Footer />
        <CompareBar />
        <Script src="https://www.googletagmanager.com/gtag/js?id=G-J8EC6J8GPT" strategy="afterInteractive" />
        <Script id="ga" strategy="afterInteractive">
          {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','G-J8EC6J8GPT');window.gtag=gtag;`}
        </Script>
      </body>
    </html>
  );
}
