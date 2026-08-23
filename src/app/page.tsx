import { Starfield } from "@/components/scene/starfield";
import { Frame } from "@/components/scene/frame";
import { TitleCard } from "@/components/scene/title-card";
import { Builds, EndCard, Kit, Work } from "@/components/scene/rest";

export default function Home() {
  return (
    <>
      <Starfield />
      <div className="grain" aria-hidden />
      <div className="vignette" aria-hidden />
      <Frame />
      <main className="flex-1">
        <div className="mx-auto w-full max-w-5xl px-5 sm:px-8">
          <TitleCard />
        </div>
        <Builds />
        <div className="mx-auto w-full max-w-5xl px-5 sm:px-8">
          <Work />
          <Kit />
          <EndCard />
        </div>
      </main>
    </>
  );
}
