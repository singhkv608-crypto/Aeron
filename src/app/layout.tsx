import type { Metadata } from "next";
import { Manrope } from "next/font/google";
import "./globals.css";

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Aeron.ai — Engineering AI-First Businesses",
  description:
    "We design premium AI websites and intelligent automation that help ambitious businesses modernize, operate smarter, and grow with confidence.",
  openGraph: {
    title: "Aeron.ai — Engineering AI-First Businesses",
    description:
      "We design premium AI websites and intelligent automation that help ambitious businesses modernize, operate smarter, and grow with confidence.",
    type: "website",
    siteName: "Aeron.ai",
  },
  robots: { index: true, follow: true },
  icons: [{ rel: "icon", url: "/favicon.png", sizes: "48x48" }],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${manrope.variable}`}>
      <body className="min-h-screen bg-background font-sans antialiased">
        {children}
      </body>
    </html>
  );
}
