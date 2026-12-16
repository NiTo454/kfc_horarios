import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { PwaSupport } from "@/components/PwaSupport";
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
  title: "Turno | Horarios de equipo",
  description: "Consulta y organiza los horarios semanales de tu equipo.",
  manifest: "/manifest.webmanifest",
  icons: {
    icon: "/icons/kfc-chicken-192.png",
    apple: "/icons/kfc-chicken-512.png",
  },
  appleWebApp: { capable: true, title: "Turno", statusBarStyle: "default" },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#c8102e",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="es"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <PwaSupport />
        {children}
      </body>
    </html>
  );
}
