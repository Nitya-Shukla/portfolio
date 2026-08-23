import { Wall } from "@/components/bento/wall";
import { Dock } from "@/components/bento/dock";

export default function Home() {
  return (
    <main className="mx-auto w-full max-w-6xl px-4 pb-28 pt-6 sm:px-6 sm:pt-10">
      <Wall />
      <Dock />
    </main>
  );
}
