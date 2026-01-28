import type { Metadata } from "next";
import { Inter, Poppins } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const poppins = Poppins({
  weight: ["400", "600", "700"],
  subsets: ["latin"],
  variable: "--font-poppins",
});

export const metadata: Metadata = {
  title: "Ultra Vision | Solar Energy Solutions",
  description:
    "Professional solar panel installation and renewable energy solutions for residential and commercial projects.",
  keywords:
    "solar panels, renewable energy, solar installation, sustainable energy",
  authors: [{ name: "Ultra Vision" }],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://ultravision.com",
    title: "Ultra Vision | Solar Energy Solutions",
    description:
      "Professional solar panel installation and renewable energy solutions",
    images: [
      {
        url: "https://ultravision.com/og-image.jpg",
        width: 1200,
        height: 630,
      },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${poppins.variable}`}>
      <body className="bg-white">
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
