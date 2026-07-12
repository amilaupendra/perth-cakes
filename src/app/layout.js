import { Inter, Fraunces } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
});

export const metadata = {
  title: "Custom Cakes Perth WA | Sugar & Bloom Cakes",
  description: "Bespoke wedding, birthday, and celebration cakes in Perth, Western Australia. Beautifully designed, artisan-crafted, and utterly delicious.",
  keywords: "cakes Perth, wedding cake designer Perth WA, custom birthday cakes Perth, cake delivery Perth metro, bespoke desserts WA",
  openGraph: {
    title: "Sugar & Bloom Cakes | Custom Cakes Perth WA",
    description: "Bespoke wedding, birthday, and celebration cakes in Perth, Western Australia.",
    url: "https://sugarandbloomcakes.com.au",
    siteName: "Sugar & Bloom Cakes",
    locale: "en_AU",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Bakery",
    name: "Sugar & Bloom Cakes",
    image: "https://sugarandbloomcakes.com.au/placeholder-hero.jpg",
    "@id": "https://sugarandbloomcakes.com.au",
    url: "https://sugarandbloomcakes.com.au",
    telephone: "1300 000 000",
    address: {
      "@type": "PostalAddress",
      streetAddress: "123 Placeholder St",
      addressLocality: "Perth",
      addressRegion: "WA",
      postalCode: "6000",
      addressCountry: "AU",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: -31.9505,
      longitude: 115.8605,
    },
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
      ],
      opens: "09:00",
      closes: "17:00",
    },
  };

  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className={`${inter.variable} ${fraunces.variable} antialiased text-foreground bg-background`}>
        {children}
      </body>
    </html>
  );
}
