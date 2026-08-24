import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Reveal } from "./reveal";

type Props = {
  eyebrow: string;
  title: ReactNode;
  subtitle?: string;
  light?: boolean;
  className?: string;
};

export function SectionHeader({ eyebrow, title, subtitle, light = false, className }: Props) {
  return (
    <Reveal className={cn("mx-auto max-w-2xl text-center", className)}>
      <span
        className={cn(
          "eyebrow",
          light && "border-white/20 bg-white/10 text-white",
        )}
      >
        {eyebrow}
      </span>
      <h2 className={cn("heading mt-5", light ? "text-white" : "text-navy")}>{title}</h2>
      {subtitle && (
        <p className={cn("mt-4 text-base leading-relaxed", light ? "text-white/70" : "text-navy/60")}>
          {subtitle}
        </p>
      )}
    </Reveal>
  );
}
