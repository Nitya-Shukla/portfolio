import type { Metadata } from "next";
import { Caveat, Figtree, Geist, Geist_Mono, Pixelify_Sans } from "next/font/google";
import "./globals.css";
import "./camp.css";
import { her } from "@/lib/content";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });
// A pixel face for display, matching the pixelated world; a friendly sans for reading; a pen face for the signature.
const pixel = Pixelify_Sans({ variable: "--font-pixel", subsets: ["latin"] });
const figtree = Figtree({ variable: "--font-figtree", subsets: ["latin"] });
const caveat = Caveat({ variable: "--font-caveat", subsets: ["latin"], weight: "600" });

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
    <html lang="en" className={`dark ${geistSans.variable} ${geistMono.variable} ${pixel.variable} ${figtree.variable} ${caveat.variable} antialiased`}>
      <body className="flex min-h-screen flex-col font-sans">{children}</body>
    </html>
  );
}
