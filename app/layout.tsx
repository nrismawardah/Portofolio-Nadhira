import type { Metadata } from "next";
import { description, name, portrait, siteUrl, title } from "./site";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  authors: [{ name }],
  creator: name,
  alternates: { canonical: siteUrl },
  robots: { index: true, follow: true },
  verification: { google: "MMZ_s4rEpvWaxbQJYogSYbltGrog2_j4w93XB_zzo5A" },
  openGraph: {
    type: "website",
    url: siteUrl,
    siteName: name,
    title,
    description,
    locale: "en_US",
    images: [{ url: portrait, alt: name }],
  },
  twitter: {
    card: "summary",
    title,
    description,
    images: [{ url: portrait, alt: name }],
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": siteUrl + "#website",
      url: siteUrl,
      name,
      description,
      inLanguage: "en",
      author: { "@id": siteUrl + "#person" },
    },
    {
      "@type": "ProfilePage",
      "@id": siteUrl + "#profile",
      url: siteUrl,
      name: title,
      description,
      inLanguage: "en",
      isPartOf: { "@id": siteUrl + "#website" },
      mainEntity: { "@id": siteUrl + "#person" },
    },
    {
      "@id": siteUrl + "#person",
      "@type": "Person",
      name,
      url: siteUrl,
      image: portrait,
      homeLocation: { "@type": "City", name: "Yogyakarta, Indonesia" },
      knowsAbout: ["Data Science", "Artificial Intelligence", "Web Development"],
      sameAs: [
        "https://linkedin.com/in/nrismawardah",
        "https://github.com/nrismawardah",
      ],
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
          }}
        />
      </body>
    </html>
  );
}
