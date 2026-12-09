import type { Metadata } from "next";
import "./globals.css";
import { SiteShell } from "@/components/site-shell";

export const metadata: Metadata = {
  metadataBase: new URL("https://inovativexhq.com"),
  title: { default: "Inovativex HQ | Digital Growth & Creative Studio", template: "%s | Inovativex HQ" },
  description: "A digital growth and creative studio helping ambitious businesses grow through SEO, social media, UI/UX, website design and branding.",
  openGraph: { title: "Inovativex HQ", description: "Design. Build. Grow.", type: "website" }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body><SiteShell>{children}</SiteShell></body></html>;
}