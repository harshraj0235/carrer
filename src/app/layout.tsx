import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const viewport: Viewport = {
  themeColor: "#6366f1",
};

export const metadata: Metadata = {
  metadataBase: new URL('https://rojgarresults.in'),
  title: {
    default: "RojgarResults — Latest Jobs, Government Notifications & Career Guidance",
    template: "%s | RojgarResults",
  },
  description:
    "India's fastest growing job portal. Get daily updates on latest jobs from TCS, Infosys, Wipro, Google, Amazon. Government job notifications, walk-in interviews, salary insights & interview preparation.",
  keywords: [
    "jobs in India",
    "latest job notifications",
    "government jobs",
    "IT jobs",
    "TCS hiring",
    "Infosys careers",
    "fresher jobs",
    "walk-in interviews",
    "SSC CGL",
    "IBPS PO",
    "campus hiring 2026",
  ],
  openGraph: {
    title: "RojgarResults — Latest Jobs & Career Guidance",
    description: "India's fastest growing job portal. Get daily updates on latest jobs, government notifications, walk-in interviews.",
    url: "https://rojgarresults.in",
    siteName: "RojgarResults",
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "RojgarResults — Latest Jobs & Career Guidance",
    description: "India's fastest growing job portal. Get daily updates on latest jobs, government notifications.",
  },
  alternates: {
    canonical: "https://rojgarresults.in",
  },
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
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebSite",
              "name": "RojgarResults",
              "url": "https://rojgarresults.in",
              "potentialAction": {
                "@type": "SearchAction",
                "target": "https://rojgarresults.in/jobs?q={search_term_string}",
                "query-input": "required name=search_term_string"
              }
            })
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              "name": "RojgarResults",
              "url": "https://rojgarresults.in",
              "logo": "https://rojgarresults.in/logo.png",
              "sameAs": [
                "https://twitter.com/rojgarresults",
                "https://facebook.com/rojgarresults",
                "https://linkedin.com/company/rojgarresults"
              ]
            })
          }}
        />
      </head>
      <body className="min-h-full flex flex-col">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
