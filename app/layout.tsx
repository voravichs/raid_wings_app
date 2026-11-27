import type { Metadata } from "next";
import { Atkinson_Hyperlegible, Bitter } from "next/font/google";
import "./globals.css";
import ThemeModeButton from "@/components/ui/ThemeModeButton";
import { ThemeProvider } from "next-themes";

const atkinson = Atkinson_Hyperlegible({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-atkinson",
  display: "swap",
  adjustFontFallback: false,
});

const bitter = Bitter({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-bitter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Raid Wings",
  description: "Raid Wings TTRPG",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${atkinson.variable} ${bitter.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body>
        <ThemeProvider
          attribute="data-theme"
          defaultTheme="system"
          enableSystem
          storageKey="raid-wings-theme"
        >
          {children}
          <ThemeModeButton />
        </ThemeProvider>
      </body>
    </html>
  );
}
