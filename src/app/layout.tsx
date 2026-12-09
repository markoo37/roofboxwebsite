import type { Metadata } from "next";
import localFont from "next/font/local";
import { MotionProvider } from "@/components/MotionProvider";
import "./globals.css";

const satoshi = localFont({
  src: "../../public/fonts/Satoshi_Complete/Fonts/TTF/Satoshi-Variable.ttf",
  variable: "--font-satoshi",
  weight: "300 900",
  display: "swap",
});

const spaceGrotesk = localFont({
  src: "../../public/fonts/Space_Grotesk/SpaceGrotesk-VariableFont_wght.ttf",
  variable: "--font-space-grotesk",
  weight: "300 700",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Napfény tetőbox | Tetőbox bérlés Szegeden, a Napfény városában",
  description:
    "Napfény tetőbox: tetőbox bérlés Szegeden, a Napfény városában. Thule és Hapro modellek, személyes átvétel, segítség a felszereléshez, napi, heti és havi díjak.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="hu">
      <body className={`${satoshi.variable} ${spaceGrotesk.variable} antialiased`}>
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
