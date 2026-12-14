import type { Metadata, Viewport } from "next";
import { Inter, Manrope } from "next/font/google";
import "./globals.css";
import { siteUrl } from "@/data/company";
import { getContent, defaultSeo, defaultSettings } from "@/lib/site-content";

const inter = Inter({ subsets: ["latin"], variable: "--font-sans", display: "swap" });
const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
  weight: ["600", "700", "800"],
});

export const viewport: Viewport = {
  themeColor: "#0B192C",
};

export async function generateMetadata(): Promise<Metadata> {
  const [seo, settings] = await Promise.all([
    getContent("seo", defaultSeo),
    getContent("settings", defaultSettings),
  ]);
  return {
    metadataBase: new URL(siteUrl),
    title: { default: seo.homeTitle, template: "%s | Mac Climatização" },
    description: seo.homeDescription,
    applicationName: "Mac Climatização",
    alternates: { canonical: "/" },
    openGraph: {
      type: "website",
      locale: "pt_BR",
      url: siteUrl,
      siteName: "Mac Climatização",
      title: seo.homeTitle,
      description: seo.homeDescription,
      images: [{ url: "/images/og/mac-climatizacao-og.jpg", width: 1200, height: 630 }],
    },
    twitter: {
      card: "summary_large_image",
      title: seo.homeTitle,
      description: seo.homeDescription,
      images: ["/images/og/mac-climatizacao-og.jpg"],
    },
    verification: settings.googleSiteVerification
      ? { google: settings.googleSiteVerification }
      : undefined,
  };
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR" className={`${inter.variable} ${manrope.variable}`}>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
