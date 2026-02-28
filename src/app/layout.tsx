import type { Metadata } from "next";
import { Lora } from "next/font/google";
import { Layout } from "@/components/layout/Layout";
import "./globals.css";

const lora = Lora({
  variable: "--font-lora",
  subsets: ["latin"],
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  title: "Cygnus Rover Crew",
  description: "Building skills, friendships, and futures in nature.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${lora.variable} antialiased`}
      >
        <Layout>{children}</Layout>
      </body>
    </html>
  );
}
