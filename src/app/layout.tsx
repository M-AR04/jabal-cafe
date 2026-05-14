import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Jabal Café | Luxury Coffee & Dining",
  description: "Experience luxury in every sip at Jabal. Premium coffee and dining destination for business meetings, study, and social events in Jordan.",
  keywords: "Jabal Cafe, Luxury Cafe Amman, Ein Al Basha, Specialty Coffee Jordan, Private Meeting Rooms",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${playfair.variable} ${inter.variable}`}>
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=5" />
        <link rel="icon" href="/favicon.ico" sizes="any" />
      </head>
      <body className="min-h-screen flex flex-col antialiased bg-soft-black text-white overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
