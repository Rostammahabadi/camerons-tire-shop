import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Cameron's Tire Shop | Austin, TX — New & Used Tires",
  description:
    "Austin's trusted neighborhood tire shop in Windsor Park. Tire replacement, patching, mounting, new & used tire sales. Call (512) 276-2006.",
  keywords:
    "tires Austin TX, tire shop near me, used tires Austin, tire repair Austin, Cameron's Tire Shop, Windsor Park tires",
  openGraph: {
    title: "Cameron's Tire Shop | Austin, TX",
    description:
      "Quality tire services in Windsor Park. New & used tires, repairs, mounting & more. 491+ Google reviews.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.className} antialiased`}>{children}</body>
    </html>
  );
}
