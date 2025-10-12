import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "700"], // Regular + Bold
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Dima Nesterov Portfolio",
  description:
    "Designing at the intersection of technology, creativity, and human experience",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={`${inter.className} antialiased`}>{children}</body>
    </html>
  );
}
