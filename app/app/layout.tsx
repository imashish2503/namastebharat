import type { Metadata, Viewport } from "next";
// 1. Import the fonts we set up in CSS variables
import { Poppins } from "next/font/google";
import localFont from "next/font/local"; 
import Script from "next/script";

// 2. Styles
import "./globals.css";

// 3. Font Configuration
const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-text", // Matches globals.css
  display: "swap",
});

const calSans = localFont({
  src: "../public/fonts/CalSans-SemiBold.woff2", // Ensure this file exists
  variable: "--font-heading", // Matches globals.css
  display: "swap",
});

// 4. Viewport (Theme colors for browser UI)
export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  maximumScale: 1, // Prevents auto-zoom on inputs on iOS
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#09090b" }, // Zinc-950
  ],
};

// 5. Metadata (SEO & Social Sharing)
export const metadata: Metadata = {
  title: {
    default: "Namaste — Omegle Alternative for Random Anonymous Video Chat",
    template: "%s | Namaste",
  },
  description: "Connect with India and the world through safe, random video chat. Experience Indian hospitality online.",
  keywords: ["Namaste", "Omegle alternative", "video chat", "India", "random chat", "meet strangers"],
  authors: [{ name: "Ashish" }],
  creator: "Ashish",
  // Google AdSense 
  other: {
    "google-adsense-account": "ca-pub-5019051060398614",
  },
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://www.ohmegle.me"),
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/",
    siteName: "Namaste",
    title: "Namaste — By India, For the World",
    description: "The premium way to meet new people. Safe, anonymous, and culturally rich.",
    images: [
      {
        url: "/og-image.png", // Make sure to create this image in /public
        width: 1200,
        height: 630,
        alt: "Namaste Preview",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Namaste — Random Video Chat",
    description: "Connect with the world, the Indian way.",
    images: ["/og-image.png"],
    creator: "@yourhandle",
  },
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon-16x16.png",
    apple: "/apple-icon.png",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Namaste",
    url: process.env.NEXT_PUBLIC_SITE_URL || "https://www.ohmegle.me",
    description: "Celebrate Indian culture and connect with the world through video.",
  };

  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${poppins.variable} ${calSans.variable} font-sans min-h-screen bg-zinc-950 text-white antialiased selection:bg-orange-500/30`}
      >
        {/* Accessibility: Skip to Content */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] px-4 py-2 bg-white text-black font-bold rounded-md shadow-lg ring-2 ring-orange-500"
        >
          Skip to content
        </a>

        {/* NOTE: AppBar is removed from here. 
            Add <AppBar /> to your page.tsx files instead. 
            This allows the Chat page to update the "Online" count dynamically.
        */}

        <main id="main-content" className="flex-grow">
          {children}
        </main>

        {/* Structured Data for Google */}
        <Script
          id="namaste-schema"
          type="application/ld+json"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        
        {/* Analytics (Optional - keeping space for it) */}
        {/* <Analytics /> */}
      </body>
    </html>
  );
}