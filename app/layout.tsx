// app/layout.tsx
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Script from "next/script";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { SITE_URL, DEFAULT_OG_IMAGE, LINKEDIN_URL } from "@/lib/seo";
import "./globals.css";

const GA_MEASUREMENT_ID = "G-VZ7NSMLRPD";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Automatoro | Automations for Dental Front Desks",
    template: "%s | Automatoro",
  },
  description:
    "Simple automations for dental front desks: new-patient intake by phone, recall texts that fill cleaning slots, and after-hours triage and booking.",
  openGraph: {
    title: "Automatoro | Automations for Dental Front Desks",
    description:
      "Simple automations for dental front desks: new-patient intake by phone, recall texts that fill cleaning slots, and after-hours triage and booking.",
    type: "website",
    url: SITE_URL,
    images: [DEFAULT_OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: "Automatoro | Automations for Dental Front Desks",
    description:
      "Simple automations for dental front desks: new-patient intake by phone, recall texts that fill cleaning slots, and after-hours triage and booking.",
    images: [DEFAULT_OG_IMAGE.url],
  },
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Automatoro",
  url: SITE_URL,
  email: "youssef@automatoro.com",
  sameAs: [LINKEDIN_URL],
  description:
    "Automatoro sets up simple automations for dental front desks: new-patient intake by phone, recall texts, and after-hours triage and booking.",
  founder: {
    "@type": "Person",
    name: "Youssef El Beqqal",
  },
};

const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "Automatoro",
  url: SITE_URL,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <head>
        <link
          rel="alternate"
          type="application/rss+xml"
          title="Automatoro Blog"
          href="/feed.xml"
        />
        <script
          type="application/ld+json"
          // eslint-disable-next-line react/no-danger
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
        <script
          type="application/ld+json"
          // eslint-disable-next-line react/no-danger
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
        />
      </head>
      <body className="min-h-full flex flex-col">
        <div className="flex min-h-full flex-1 flex-col items-center bg-background">
          <Header />
          {children}
          <Footer />
        </div>
        <Script
          src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', '${GA_MEASUREMENT_ID}');
          `}
        </Script>
      </body>
    </html>
  );
}
