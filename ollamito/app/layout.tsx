import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Ollamito -- AI Chat",
  description:
    "A refined AI chat experience powered by Ollama open-source models",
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
      <body className="font-sans font-light text-primary">{children}</body>
    </html>
  );
}
