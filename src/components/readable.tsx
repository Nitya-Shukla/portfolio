"use client";

import { TitleCard } from "@/components/film/title-card";
import { ActOne, ActThree, ActTwo, Credits } from "@/components/film/acts";
import { EndCard } from "@/components/film/end-card";

/**
 * The version for people who did not come here to type. Same content, plain
 * page, no shell. Linked from the terminal and reachable at /page.
 */
export function Readable({ back = true }: { back?: boolean }) {
  return (
    <main className="mx-auto w-full max-w-4xl flex-1 px-5 pb-24 sm:px-8">
      {back ? (
        <div className="flex items-center justify-between py-5">
          <a
            href="/"
            className="font-mono text-[11.5px] text-muted-foreground transition-colors hover:text-lime"
          >
            <span className="text-lime">$</span> back to the terminal
          </a>
          <span className="label hidden sm:inline">readable version</span>
        </div>
      ) : null}
      <TitleCard />
      <ActOne />
      <ActTwo />
      <ActThree />
      <Credits />
      <EndCard />
    </main>
  );
}
