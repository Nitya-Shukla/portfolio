import type { Metadata } from "next";
import { Readable } from "@/components/readable";

export const metadata: Metadata = {
  title: "Nitya Shukla · Backend Engineer",
  description:
    "Backend engineer. Python and APIs, agents that use tools, and the layers underneath that nobody sees until they break.",
};

export default function Page() {
  return (
    <>
      <div className="grain" aria-hidden />
      <Readable />
    </>
  );
}
