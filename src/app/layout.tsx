import type { Metadata } from "next";
import localFont from "next/font/local";
import { MotionProvider } from "@/components/MotionProvider";
import { PaletteSelectorMount } from "@/components/palette/PaletteSelectorMount";
import { paletteSelectorEnabled } from "@/theme/config";
import { defaultPalette } from "@/theme/palettes";
import { defaultPaletteCss, paletteRestoreScript } from "@/theme/server";
import { ThemeProvider } from "@/theme/ThemeProvider";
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
    // The restore script may set the palette on <html> before React hydrates
    <html lang="hu" data-palette={defaultPalette.id} suppressHydrationWarning>
      <head>
        <style id="palette-default" dangerouslySetInnerHTML={{ __html: defaultPaletteCss() }} />
        {paletteSelectorEnabled ? (
          <script id="palette-restore" dangerouslySetInnerHTML={{ __html: paletteRestoreScript() }} />
        ) : null}
      </head>
      <body className={`${satoshi.variable} ${spaceGrotesk.variable} antialiased`}>
        <ThemeProvider>
          <MotionProvider>{children}</MotionProvider>
          {paletteSelectorEnabled ? <PaletteSelectorMount /> : null}
        </ThemeProvider>
      </body>
    </html>
  );
}
