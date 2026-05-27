import type { Metadata } from "next";
import { Fraunces, Inter, JetBrains_Mono, Anton } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";
import Navigation from "@/components/Navigation";
import ScrollBadge from "@/components/ScrollBadge";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
  axes: ["opsz", "SOFT"],
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

const anton = Anton({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-poster",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Vibe Guru — Songs, Shows & Stories",
  description:
    "A travelling songwriter's journal of records, road dates, and the quiet hours in between.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${fraunces.variable} ${inter.variable} ${jetbrains.variable} ${anton.variable}`}>
      <body className="bg-coal text-bone antialiased selection:bg-ochre/40 selection:text-coal">
        <SmoothScroll>
          <Navigation />
          <main>{children}</main>
          <ScrollBadge />
        </SmoothScroll>
      </body>
    </html>
  );
}
