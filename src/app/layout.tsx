import type { Metadata, Viewport } from "next";
import "./globals.css";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: { default: "Edible Oils in Pune | " + siteConfig.name, template: "%s | " + siteConfig.name },
  description: siteConfig.description,
  keywords: ["edible oils", "almond oil", "safflower oil", "sunflower oil", "soybean oil", "coconut oil", "Pune", "Originals"],
  applicationName: siteConfig.name,
  alternates: { canonical: "/" },
  openGraph: { type: "website", locale: "en_IN", siteName: siteConfig.name, title: "Edible Oils in Pune | " + siteConfig.name, description: siteConfig.description },
  twitter: { card: "summary_large_image", title: "Edible Oils in Pune | " + siteConfig.name, description: siteConfig.description },
  robots: { index: true, follow: true }
};

export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#f7f4eb" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en-IN"><body><SiteHeader /><main>{children}</main><SiteFooter /></body></html>;
}
