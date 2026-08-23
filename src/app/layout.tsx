import type { Metadata } from "next";
import { JetBrains_Mono, Space_Grotesk, Inter } from "next/font/google";
import "./globals.css";
import { her } from "@/lib/content";

const display = Space_Grotesk({ variable: "--font-display", subsets: ["latin"] });
const body = Inter({ variable: "--font-body", subsets: ["latin"] });
const mono = JetBrains_Mono({ variable: "--font-mono-face", subsets: ["latin"] });

export const metadata: Metadata = {
  title: `${her.name} · ${her.role}`,
  description:
    "Backend engineer. Python and APIs, agents that use tools, and the layers underneath that nobody sees until they break.",
  keywords: ["backend engineer", "Python", "FastAPI", "MCP", "agents", "Nitya Shukla"],
  authors: [{ name: her.name, url: her.links.github }],
  openGraph: {
    title: `${her.name} · ${her.role}`,
    description: her.logline,
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${display.variable} ${body.variable} ${mono.variable} h-full antialiased`}
    >
      <head>
        <noscript>
          {/* Reveals are JS-driven; without it, show everything. */}
          <style>{`[data-cut]{opacity:1!important;transform:none!important}`}</style>
        </noscript>
      </head>
      <body className="flex min-h-full flex-col">{children}</body>
    </html>
  );
}
