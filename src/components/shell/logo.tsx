/** A compact mark for neofetch. Blocks, not ascii-art faces. */
export function Logo() {
  const rows = [
    "███╗   ██╗███████╗",
    "████╗  ██║██╔════╝",
    "██╔██╗ ██║███████╗",
    "██║╚██╗██║╚════██║",
    "██║ ╚████║███████║",
    "╚═╝  ╚═══╝╚══════╝",
  ];
  return (
    <pre
      aria-label="NS"
      className="mb-1 select-none whitespace-pre text-[9px] leading-[1.15] text-lime/80 sm:text-[11px]"
    >
      {rows.join("\n")}
    </pre>
  );
}
