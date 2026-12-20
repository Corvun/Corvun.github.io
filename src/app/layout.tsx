import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Corvun",
  description: "Mathematics, research papers, handouts, projects, and blog.",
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
