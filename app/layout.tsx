import type { Metadata } from "next";
import { Nunito, DM_Sans } from "next/font/google";
import "./globals.css";

const display = Nunito({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["600", "700", "800"],
});

const body = DM_Sans({
  subsets: ["latin"],
  variable: "--font-body",
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Mrunmayee's Journey | AI & Software Engineer Portfolio",
  description:
    "Explore Mrunmayee Sangode's cozy adventure portfolio — AI systems, distributed backends, GenAI projects, and research at IIIT Nagpur & Amazon MLSS.",
  keywords: [
    "Mrunmayee Sangode",
    "AI Engineer",
    "GenAI",
    "RAG",
    "Distributed Systems",
    "IIIT Nagpur",
    "Portfolio",
  ],
  authors: [{ name: "Mrunmayee Sangode" }],
  openGraph: {
    title: "Mrunmayee's Journey",
    description:
      "A playable world portfolio — AI engineering, agentic workflows, and production systems.",
    type: "website",
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: "Mrunmayee's Journey",
    description: "AI Engineer · GenAI · Distributed Systems",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-theme="day" suppressHydrationWarning>
      <body
        className={`${display.variable} ${body.variable} font-body antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
