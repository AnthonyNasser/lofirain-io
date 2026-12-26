import type { Metadata, Viewport } from "next";
import { Figtree } from "next/font/google";
import "./globals.css";

const figtree = Figtree({
  subsets: ["latin"],
  variable: "--font-figtree",
  weight: ["400", "500", "600", "700", "800", "900"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "LofiRain | Endless lo-fi and a focus timer for iPhone",
    template: "%s | LofiRain",
  },
  description:
    "Preview LofiRain 2.0 on iPhone. Five cloud musicians compose endless lo-fi as you listen. Add ambient sounds, block distractions and see your listening history.",
};

export const viewport: Viewport = {
  themeColor: "#efe8fc",
  colorScheme: "light",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`h-full antialiased ${figtree.variable}`}>
      <body className="min-h-full">{children}</body>
    </html>
  );
}
