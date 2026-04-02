import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Leadio -- AI Lead Generation Agent",
  description:
    "AI-powered lead generation and outreach platform. Find leads anywhere in the world with intelligent search.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
      </head>
      <body className="font-sans font-light antialiased">{children}</body>
    </html>
  );
}
