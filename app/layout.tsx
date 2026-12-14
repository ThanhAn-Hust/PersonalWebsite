import type { Metadata } from "next"
import localFont from "next/font/local"
import { Anton, Asap } from "next/font/google"
import { PageTransition } from "@/components/motion/page-transition"
import { SmoothScroll } from "@/components/motion/smooth-scroll"
import { SiteHeader } from "@/components/layout/site-header"
import { portfolio, siteUrl } from "@/lib/portfolio"

import { LanguageProvider } from "@/contexts/language-context"
import "./globals.css"

const asap = Asap({
  subsets: ["latin", "vietnamese"],
  variable: "--font-asap",
  display: "swap",
})

// Humane has no Vietnamese glyphs; headings switch to Anton in Vietnamese.
const anton = Anton({
  subsets: ["latin", "vietnamese"],
  weight: "400",
  variable: "--font-anton",
  display: "swap",
})

const humane = localFont({
  src: "./fonts/humane-bold.otf",
  variable: "--font-humane",
  display: "swap",
  weight: "700",
})

const siteTitle = `${portfolio.nameVi} (${portfolio.name}) — ${portfolio.jobTitle}`
const siteDescription =
  "Portfolio của Lê Văn Thành An (Le Van Thanh An) — Software Developer tại Hà Nội. Web, backend, game Unity và VR. Web, backend, and interactive software."

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: siteTitle, template: `%s — ${portfolio.nameVi}` },
  description: siteDescription,
  applicationName: portfolio.nameVi,
  authors: [{ name: portfolio.nameVi, url: siteUrl }],
  creator: portfolio.nameVi,
  keywords: [
    "Lê Văn Thành An",
    "Le Van Thanh An",
    "Thành An",
    "Thanh An",
    "Software Developer",
    "Web Developer Hà Nội",
    "Unity Game Developer",
    "Portfolio",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "profile",
    url: "/",
    siteName: portfolio.nameVi,
    title: siteTitle,
    description: siteDescription,
    locale: "vi_VN",
    alternateLocale: ["en_US"],
    firstName: "Thành An",
    lastName: "Lê Văn",
  },
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: siteDescription,
  },
  robots: { index: true, follow: true },
  icons: {
    icon: "/favicon.svg",
  },
}

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: portfolio.nameVi,
  alternateName: [portfolio.name, "Thành An", "Thanh An"],
  jobTitle: portfolio.jobTitle,
  url: siteUrl,
  email: `mailto:${portfolio.email}`,
  address: { "@type": "PostalAddress", addressLocality: "Hà Nội", addressCountry: "VN" },
  sameAs: Object.values(portfolio.socials),
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      className={`${asap.variable} ${humane.variable} ${anton.variable} scroll-auto bg-background`}
    >
      <body className="m-0 min-w-[320px] max-w-full overflow-x-hidden bg-background font-sans text-foreground [text-rendering:optimizeLegibility] selection:bg-foreground selection:text-background">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd).replace(/</g, "\\u003c") }}
        />
        <LanguageProvider>
          <PageTransition>
            <SmoothScroll />
            <SiteHeader />
            {children}
          </PageTransition>
        </LanguageProvider>
      </body>
    </html>
  )
}
