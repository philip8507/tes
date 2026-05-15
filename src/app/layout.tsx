import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Nordisk Kapitalpilot",
  description: "Svensk fintech-plattform för kassaflöde, risk och kapitalbeslut."
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="sv" className="dark">
      <body>{children}</body>
    </html>
  );
}
