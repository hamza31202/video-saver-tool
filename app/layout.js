import "./globals.css";
import { Header, Footer } from "@/components/Chrome";
import { SITE } from "@/lib/site";

export const metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: `${SITE.name} – ${SITE.tagline} | MP4, WebM & MOV`,
    template: `%s | ${SITE.name}`,
  },
  description: SITE.description,
  keywords: ["download my own video", "direct mp4 link downloader", "save video from link", "video quality converter", "720p webm converter"],
  openGraph: {
    title: `${SITE.name} – ${SITE.tagline}`,
    description: SITE.description,
    url: SITE.url,
    siteName: SITE.name,
    type: "website",
  },
  twitter: { card: "summary_large_image", title: `${SITE.name} – ${SITE.tagline}`, description: SITE.description },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
