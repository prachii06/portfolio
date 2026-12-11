import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Prachi Gohil — Backend & Systems Developer",
  description:
    "Personal engineering portfolio of Prachi Gohil, a Computer Science & Engineering student focused on backend engineering, distributed systems, event-driven architecture, and cloud infrastructure.",
  keywords: [
    "Prachi Gohil",
    "Backend Developer",
    "Systems Engineer",
    "Distributed Systems",
    "Go",
    "Kafka",
    "Cloud Infrastructure",
    "CHARUSAT",
  ],
  openGraph: {
    title: "Prachi Gohil — Backend & Systems Developer",
    description:
      "Building reliable systems. Exploring complex architectures. Backend engineering, distributed systems, and cloud infrastructure.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Prachi Gohil — Backend & Systems Developer",
    description:
      "Building reliable systems. Exploring complex architectures.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full bg-[#050505] antialiased`}
    >
      <body className="min-h-full bg-[#050505] text-[#F5F5F5] flex flex-col">
        {children}
      </body>
    </html>
  );
}
