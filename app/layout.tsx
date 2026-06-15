import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "BrewMetrics – Homebrew Formula Performance Monitor",
  description: "Track install times, success rates, and dependency conflicts for Homebrew formulas. Built for DevOps engineers, Mac developers, and CI/CD teams."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="35800bdb-d21a-4a21-a662-49182a2d8ef5"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] min-h-screen font-mono">
        {children}
      </body>
    </html>
  );
}
