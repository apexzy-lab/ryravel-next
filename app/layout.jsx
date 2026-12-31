import "./globals.css";
import "./homepage.css";
import SiteChrome from "./components/SiteChrome";
import { CLARITY_HEAD_SCRIPT } from "./lib/clarity";
import { DEFAULT_DESCRIPTION, organizationJsonLd, SITE_NAME, SITE_URL } from "./seo";

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Ryravel | Bespoke Travel Designed Around How You Feel",
    template: "%s · Ryravel",
  },
  description: DEFAULT_DESCRIPTION,
  applicationName: SITE_NAME,
  creator: SITE_NAME,
  publisher: SITE_NAME,
  keywords: ["bespoke luxury travel", "worldwide luxury travel", "private international journeys", "luxury travel designed around how you feel", "emotion-led travel", "private safaris", "Tanzania luxury travel", "private Zanzibar journeys"],
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon.png", type: "image/png", sizes: "512x512" },
    ],
    shortcut: "/favicon.ico",
    apple: { url: "/apple-icon.png", type: "image/png", sizes: "512x512" },
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <script id="ryravel-theme-boot" dangerouslySetInnerHTML={{ __html: "try{document.documentElement.dataset.theme=localStorage.getItem('ryravel-theme')==='light'?'light':'dark'}catch{document.documentElement.dataset.theme='dark'}" }} />
        <script id="ryravel-clarity-loader" dangerouslySetInnerHTML={{ __html: CLARITY_HEAD_SCRIPT }} />
      </head>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }} />
        <SiteChrome>{children}</SiteChrome>
      </body>
    </html>
  );
}
