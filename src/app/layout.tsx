import type { Metadata } from "next";
import { Inter, Sora } from "next/font/google";
import Script from "next/script";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const display = Sora({
  variable: "--font-display",
  subsets: ["latin"],
  display: "swap",
  weight: ["500", "600", "700"],
});

export const metadata: Metadata = {
  title: {
    default: "5th Auto Supply Chain Summit 2027 | 12 February, Pune | ISCM Forums",
    template: "%s | Auto Supply Chain Summit 2027",
  },
  description:
    "The 5th Auto Supply Chain Summit by ISCM Forums brings India's automotive procurement, logistics and planning leaders together in Pune on 12 February 2027.",
  icons: { icon: "/favicon.svg" },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${inter.variable} ${display.variable} h-full`}>
      <body className="min-h-full flex flex-col">
        {children}
        <Script src="https://www.aijugaad.co/feedback-widget.js" data-project="aijfb_nyS3WhqYQVsKIwD_8624OgU9s1srk3Jw" strategy="lazyOnload" />
      </body>
    </html>
  );
}
