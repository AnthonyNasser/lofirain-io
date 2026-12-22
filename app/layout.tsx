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
    default: "LofiRain | Lofi music and focus timer for iPhone",
    template: "%s | LofiRain",
  },
  description:
    "Tap a session to start lofi music, ambient sounds, and a focus timer with built-in breaks. Choose from ten sessions or customize your own.",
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
