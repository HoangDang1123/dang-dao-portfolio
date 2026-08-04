import type { Metadata } from "next";
import { JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { Providers } from "@/components/common/Providers";
import { Header } from "@/components/layout/Header";
import { Cursor } from "@/components/common/Cursor";
import { Footer } from "@/components/layout/Footer";
import { ScrollToTop } from "@/components/common/ScrollToTop";

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Dang Dao — Portfolio",
  description: "Full-stack developer crafting digital experiences",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${jetbrainsMono.variable} antialiased`} suppressHydrationWarning>
      <body className="cursor-none">
        <Providers>
          <Cursor />
          <ScrollToTop />
          <div className="scroll-container">
            <Header />
            <main className="pt-header">{children}</main>
            <Footer />
          </div>
        </Providers>
      </body>
    </html>
  );
}
