import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { her } from "@/lib/content";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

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
    <html lang="en" className={`dark ${geistSans.variable} ${geistMono.variable} antialiased`}>
      <body className="flex min-h-screen flex-col font-sans">{children}</body>
    </html>
  );
}
