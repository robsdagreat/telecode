import type { Metadata, Viewport } from "next";
import "./globals.css";
import { PWARegister } from "@/components/PWARegister";

export const metadata: Metadata = {
  title: "Telecode",
  description: "A mobile-first gamified coding challenge app. Level up, one challenge at a time.",
  manifest: "/manifest.json",
  applicationName: "Telecode",
  icons: {
    icon: [
      { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: "/icon-192.png",
  },
  appleWebApp: {
    capable: true,
    title: "Telecode",
    statusBarStyle: "black-translucent",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  themeColor: "#09090f",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body style={{ background: "#09090f", margin: 0 }}>
        <PWARegister />
        <div style={{ maxWidth: 430, margin: "0 auto", minHeight: "100vh" }}>
          {children}
        </div>
      </body>
    </html>
  );
}
