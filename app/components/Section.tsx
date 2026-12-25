import { ReactNode } from "react";

// One vertical rhythm + one container for every section on every page, so
// spacing and side-margins never drift. `container={false}` for full-bleed
// bands that manage their own width. `tone="lapis"` for the jewel bands.
export default function Section({
  children,
  container = true,
  tone = "paper",
  className = "",
  as: Tag = "section",
}: {
  children: ReactNode;
  container?: boolean;
  tone?: "paper" | "lapis" | "none";
  className?: string;
  as?: "section" | "div";
}) {
  const bg = tone === "lapis" ? "bg-lapis text-paper" : tone === "paper" ? "bg-paper" : "";
  const inner = container ? "mx-auto max-w-[1280px] px-6 md:px-10" : "";
  return (
    <Tag className={`py-28 md:py-40 ${bg} ${className}`}>
      <div className={inner}>{children}</div>
    </Tag>
  );
}
