import type { Metadata } from "next";
import { Wall } from "@/components/bento/wall";
import { Dock } from "@/components/bento/dock";

export const metadata: Metadata = {
  title: "Nitya Shukla · Backend Engineer",
  description:
    "Backend engineer. Python and APIs, agents that use tools, and the layers underneath that nobody sees until they break.",
};

export default function Page() {
  return (
    <main className="mx-auto w-full max-w-6xl flex-1 px-4 pb-36 pt-6 sm:px-6 sm:pt-10">
      <div className="mb-5 flex items-center justify-between">
        <a
          href="/"
          className="font-mono text-[11.5px] text-muted-foreground transition-colors hover:text-lime"
        >
          <span className="text-lime">$</span> back to the terminal
        </a>
        <span className="label hidden sm:inline">readable version</span>
      </div>
      <Wall />
      <Dock />
    </main>
  );
}
