import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  applicationName: "Flint Nova",
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "Flint Nova",
  },
  title: {
    default: "Flint Nova",
    template: "%s | Flint Nova",
  },
  description:
    "Flint Nova Technologies is an AI engineering company building practical AI products, services and open-source software.",
  formatDetection: {
    telephone: false,
  },
  icons: {
    apple: "/flint-nova-mark.png",
    icon: "/flint-nova-mark.png",
  },
  manifest: "/manifest.webmanifest",
};

export const viewport: Viewport = {
  colorScheme: "light",
  initialScale: 1,
  interactiveWidget: "overlays-content",
  themeColor: "#f8f7f2",
  viewportFit: "cover",
  width: "device-width",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full">{children}</body>
    </html>
  );
}
