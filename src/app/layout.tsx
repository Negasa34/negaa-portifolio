import type { Metadata, Viewport } from "next";
import { Manrope, Playfair_Display } from "next/font/google";
import { profile } from "@/lib/data";
import "./globals.css";

const display = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
  style: ["normal", "italic"]
});

const body = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap"
});

const title = `${profile.fullName} — Full-Stack Web Developer & AI Engineer`;
const description =
  "Negasa Chala is a Full-Stack Web Developer and AI Engineer from Ethiopia, studying Computer Science at Ambo University. Building modern web applications and intelligent AI tools.";

// Set NEXT_PUBLIC_SITE_URL to the production domain at deploy time so that
// the generated Open Graph image resolves to an absolute URL.
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: title,
    template: `%s | ${profile.fullName}`
  },
  description,
  keywords: [
    "Negasa Chala",
    "Full-Stack Developer",
    "AI Engineer",
    "Web Developer Ethiopia",
    "Ambo University",
    "React",
    "Next.js",
    "TypeScript",
    "Node.js",
    "Python",
    "Ollama",
    "AI Agents"
  ],
  authors: [{ name: profile.fullName, url: profile.github }],
  creator: profile.fullName,
  publisher: profile.fullName,
  applicationName: "Negasa Chala Portfolio",
  category: "technology",
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true }
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: profile.fullName,
    title,
    description:
      "A premium developer portfolio showcasing full-stack web development and AI engineering work."
  },
  twitter: {
    card: "summary_large_image",
    title,
    description:
      "Full-Stack Web Developer & AI Engineer. Building modern web applications and intelligent AI tools."
  }
};

export const viewport: Viewport = {
  themeColor: "#080604",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body>
        <a href="#home" className="skip-link">
          Skip to content
        </a>
        {children}
        <noscript>
          <style>{`.reveal{opacity:1!important;transform:none!important}`}</style>
        </noscript>
      </body>
    </html>
  );
}
