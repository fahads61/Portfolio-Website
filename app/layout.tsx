import type { Metadata } from "next";
import { Anton } from "next/font/google";
import "./globals.css";

const anton = Anton({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-anton",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Ahmed - Full Stack Web Developer",
    template: "%s | Ahmed Portfolio",
  },
  description: "Full Stack Developer specializing in React, Next.js, Node.js, WordPress, Shopify, and AI Solutions. 5+ years of experience delivering high-performing web applications.",
  keywords: [
    "Full Stack Developer",
    "React Developer",
    "Next.js Developer",
    "Node.js Developer",
    "WordPress Developer",
    "Shopify Developer",
    "eCommerce Developer",
    "Web Developer",
    "Frontend Developer",
    "Backend Developer",
    "AI Integration",
    "Web Application",
  ],
  authors: [{ name: "Ahmed" }],
  creator: "Ahmed",
  openGraph: {
    title: "Ahmed - Full Stack Web Developer",
    description: "Full Stack Developer specializing in React, Next.js, WordPress, Shopify, and AI Solutions.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Ahmed - Full Stack Web Developer",
    description: "Full Stack Developer specializing in React, Next.js, WordPress, Shopify, and AI Solutions.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={anton.variable}>
      <body className="font-system antialiased">
        {children}
      </body>
    </html>
  );
}
