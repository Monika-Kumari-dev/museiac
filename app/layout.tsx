import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Partner with Museiac",
  description:
    "Labels, sync teams, and brands: distribute, license, and grow music globally with Museiac.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="font-body text-paper antialiased">{children}</body>
    </html>
  );
}
