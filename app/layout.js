import "./globals.css";

export const metadata = {
  title: "DsArt — Social Media, Posts & Client Messaging Agency",
  description:
    "DsArt is a Satna-based digital agency. We manage your social media posts, scheduling and client text/WhatsApp messaging, plus web and app development.",
};

export const viewport = {
  themeColor: "#111827",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
