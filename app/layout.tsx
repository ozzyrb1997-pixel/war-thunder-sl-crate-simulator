import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.SITE_URL ?? "http://localhost:3000"),
  title: "War Thunder SL Crate Simulator",
  description:
    "Editable local simulator for War Thunder Silver Lions crates with Monte Carlo analysis.",
  manifest: "/manifest.webmanifest",
  applicationName: "SL Crate Simulator",
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: "SL Crates",
  },
  openGraph: {
    title: "War Thunder SL Crate Simulator",
    description:
      "Explore historical reward pools, batch openings, Monte Carlo results, and rare vehicles.",
    images: [{ url: "/og.png", width: 1731, height: 909 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "War Thunder SL Crate Simulator",
    description:
      "Explore historical reward pools, batch openings, Monte Carlo results, and rare vehicles.",
    images: ["/og.png"],
  },
  icons: {
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
    ],
    shortcut: "/favicon.svg",
    apple: "/icon-192.png",
  },
};

export const viewport = {
  themeColor: "#050914",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
