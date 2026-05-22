import type { Metadata } from "next";
import { Orbitron, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { GameProvider } from "@/components/providers/GameProvider";

const orbitron = Orbitron({
  variable: "--font-orbitron",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
});

const jetbrains = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "ASCENSION OS — Real Life RPG",
  description:
    "Gamified productivity system for CSCA exam prep. Level up through discipline, study, and focus.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${orbitron.variable} ${jetbrains.variable} h-full`}>
      <body
        className="cyber-bg min-h-full font-sans antialiased"
        suppressHydrationWarning
      >
        <GameProvider>{children}</GameProvider>
      </body>
    </html>
  );
}
