import { cn } from "@/lib/utils";

export function Logo({ className, light = false }: { className?: string; light?: boolean }) {
  return (
    <span
      className={cn(
        "text-lg font-bold tracking-tight",
        light ? "text-white" : "text-navy",
        className,
      )}
    >
      TeleTweet <span className="text-primary">Marketix</span>
    </span>
  );
}
