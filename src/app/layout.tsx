import type { Metadata } from "next";
import { Inter, Orbitron } from "next/font/google";
import { Providers } from "@/components/providers/Providers";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
});

const orbitron = Orbitron({
  subsets: ["latin"],
  variable: "--font-display",
});

export const metadata: Metadata = {
  title: {
    default: "NTara Technology | Innovate. Build. Transform.",
    template: "%s | NTara Technology",
  },
  description:
    "NTara Technology delivers enterprise AI development, cloud solutions, cybersecurity, and digital transformation for forward-thinking businesses.",
  keywords: [
    "AI development",
    "web development",
    "cloud solutions",
    "cybersecurity",
    "SaaS",
    "NTara Technology",
  ],
  authors: [{ name: "NTara Technology" }],
  openGraph: {
    title: "NTara Technology",
    description: "Innovate. Build. Transform.",
    type: "website",
    locale: "en_US",
    siteName: "NTara Technology",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} ${orbitron.variable} antialiased`}>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
