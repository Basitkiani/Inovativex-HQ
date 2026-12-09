import type { Metadata } from "next";
import "./globals.css";
import { SiteShell } from "@/components/site-shell";
export const metadata:Metadata={metadataBase:new URL("https://www.inovativex.com"),title:{default:"InovativeX | Software, AI & Ecommerce Development",template:"%s | InovativeX"},description:"Software, AI and ecommerce development under one roof. Websites, apps, ecommerce, AI automation and growth marketing.",openGraph:{title:"InovativeX",description:"Software, AI and ecommerce development under one roof.",type:"website"}};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en"><body><SiteShell>{children}</SiteShell></body></html>}