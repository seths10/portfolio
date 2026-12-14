import type { Metadata } from "next";
import { Providers } from "@/app/providers";
import { Lamp } from "@/components/lamp";
import { Masthead } from "@/components/masthead";
import { siteConfig } from "@/config/site";
import { ArrowUp, ArrowUpRight } from "lucide-react";
import localFont from "next/font/local";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: "Seth Addo | Field notes",
  description: siteConfig.description,
  icons: { icon: "/mark.svg" },
};

const geistSans = localFont({
  src: "./fonts/GeistVF.woff",
  weight: "100 900",
  variable: "--font-geist-sans",
});

const geistMono = localFont({
  src: "./fonts/GeistMonoVF.woff",
  weight: "100 900",
  variable: "--font-geist-mono",
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable}`}
    >
      <body className="antialiased" id="top">
        <Providers>
          <a className="skip" href="#main">Skip to content</a>
          <div className="sheet">
            <Masthead />
            <Lamp />
            <main id="main" tabIndex={-1}>{children}</main>
            <footer>
              <strong>Seth Addo<span className="ink">.</span></strong>
              <div className="links">
                <a href={siteConfig.links.linkedin}>LinkedIn <ArrowUpRight /></a>
                <a href={siteConfig.links.github}>GitHub <ArrowUpRight /></a>
                <a href={siteConfig.links.twitter}>X <ArrowUpRight /></a>
              </div>
              <a href="#top" className="round" aria-label="Back to top"><ArrowUp size={18} /></a>
            </footer>
          </div>
        </Providers>
      </body>
    </html>
  );
}
