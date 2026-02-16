import type { Metadata } from "next";
import { Space_Grotesk, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Diego Castro — Cultura AI First",
  description:
    "Transformo empresas com cultura AI First. Para startups e empresas que querem liderar a era da inteligência artificial.",
  openGraph: {
    title: "Diego Castro — Cultura AI First",
    description: "Transformo empresas com cultura AI First.",
    type: "website",
    images: [{ url: "/og-image.png", width: 1200, height: 630 }],
  },
  other: {
    "theme-color": "#0A0A0A",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body
        className={`${spaceGrotesk.variable} ${jetbrainsMono.variable} antialiased grain`}
      >
        {children}
      </body>
    </html>
  );
}
