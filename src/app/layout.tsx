import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { Marquee } from "@/components/layout/marquee";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-heading",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "RUSSO",
    template: "%s | RUSSO",
  },
  description:
    "Digital art portfolio — sci-fi visualization, technical concept art, and graphic realism.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${spaceGrotesk.variable} antialiased`}>
        <Marquee />
        <Header />
        <main>{children}</main>
        <div className="max-w-6xl mx-auto">
          <Footer />
        </div>
      </body>
    </html>
  );
}
