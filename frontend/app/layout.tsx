import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "Vistarix Consulting Services",
  description: "Business and financial consulting services in Bengaluru.",
};

export const viewport: Viewport = {
  themeColor: "#FAF6EA",
  colorScheme: "light",
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en-IN">
      <body>{children}</body>
    </html>
  );
}
