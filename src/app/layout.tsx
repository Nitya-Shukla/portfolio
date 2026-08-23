import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { her } from "@/lib/content";

const body = Inter({ variable: "--font-sans", subsets: ["latin"] });
const mono = JetBrains_Mono({ variable: "--font-mono", subsets: ["latin"] });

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
    <html lang="en" className={`dark ${body.variable} ${mono.variable} antialiased`}>
      <body className="flex min-h-screen flex-col overflow-x-clip font-sans">{children}</body>
    </html>
  );
}
