import type { Metadata } from "next";
import "./globals.css";
import { SmoothScroll } from "@/components/SmoothScroll";

export const metadata: Metadata = {
  title: "D'Pax Barbershop | Modern Gentlemen's Grooming | Citywalk Lippo Cikarang",
  description:
    "Barbershop modern di Citywalk Lippo Cikarang. Signature Gentlemen's Cut, Hot Towel Shave, Korean Down Perm, dan Scalp Hair Spa.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Syne:wght@600;700;800&family=Manrope:wght@400;500;600;700&family=Space+Mono:wght@400;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased selection:bg-[#B47B2B]/20 selection:text-[#161311]">
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
