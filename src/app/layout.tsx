import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AE Global Group | Abroad Eduversity",
  description:
    "Study abroad consultancy for admissions, scholarships, visa guidance, test coaching, and post-arrival support.",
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
