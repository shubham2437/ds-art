import "./globals.css";

export const metadata = {
  metadataBase: new URL("https://dsart.es"),
  alternates: { canonical: "/" },
  title: "DsArt — Social Media, Posts & Client Messaging Agency",
  description:
    "DsArt is a Satna-based digital agency. We manage your social media posts, scheduling and client text/WhatsApp messaging, plus web and app development.",
  keywords: [
    "social media management Satna",
    "social media agency Satna",
    "social media marketing Madhya Pradesh",
    "social media posting and scheduling",
    "content planning for business",
    "WhatsApp business messaging",
    "client messaging agency",
    "web development Satna",
    "app development Satna",
    "website design Satna",
    "digital agency Satna",
    "IT services Satna",
    "DsArt",
  ],
  openGraph: {
    title: "DsArt — Social Media, Posts & Client Messaging Agency",
    description:
      "Social media management, scheduled posting, WhatsApp client messaging, and web and app development for businesses in Satna and beyond.",
    url: "https://dsart.es/",
    locale: "en_IN",
    type: "website",
    siteName: "DsArt",
  },
};

export const viewport = {
  themeColor: "#111827",
};

/* Structured data: tells search engines what the business is, where it is and its official profiles. */
const structuredData = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "DsArt",
  url: "https://dsart.es/",
  description: metadata.description,
  serviceType: [
    "Social media management",
    "Scheduled social media posting",
    "Client messaging via text and WhatsApp",
    "Website development",
    "App development",
  ],
  address: {
    "@type": "PostalAddress",
    streetAddress: "Sarkit House",
    addressLocality: "Satna",
    addressRegion: "Madhya Pradesh",
    postalCode: "485001",
    addressCountry: "IN",
  },
  areaServed: { "@type": "City", name: "Satna" },
  sameAs: ["https://in.pinterest.com/dsartsatna/"],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        {children}
      </body>
    </html>
  );
}
