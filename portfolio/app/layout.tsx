import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Parv Patodia — MS AI @ Northeastern",
  description:
    "Portfolio of Parv Patodia — MS AI student at Northeastern University San Jose. Computer vision, multi-agent LLMs, robotics.",
  keywords: [
    "Parv Patodia",
    "MS AI",
    "Northeastern University",
    "Computer Vision",
    "Machine Learning",
    "Robotics",
    "Multi-Agent LLMs",
    "San Jose",
  ],
  authors: [{ name: "Parv Patodia" }],
  openGraph: {
    title: "Parv Patodia — MS AI @ Northeastern",
    description:
      "Computer vision, multi-agent LLMs, and robotics. Building at the intersection of physical systems and intelligent software.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700&family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@400;500&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
