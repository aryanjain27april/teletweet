import { cn } from "@/lib/utils";

export function Logo({ className, light = false }: { className?: string; light?: boolean }) {
  return (
    <span className={cn("flex items-center gap-2 font-bold tracking-tight", className)}>
      <svg viewBox="0 0 64 64" className="h-8 w-8" aria-hidden="true">
        <rect width="64" height="64" rx="14" fill="#0B1C2D"/>
        <path
          d="M16 24c0-3.3 2.7-6 6-6h20c3.3 0 6 2.7 6 6v12c0 3.3-2.7 6-6 6H30l-9 7v-7h1c-3.3 0-6-2.7-6-6V24z"
          fill="#1F4FD8"
        />
        <circle cx="27" cy="30" r="2.6" fill="#FACC15"/>
        <circle cx="37" cy="30" r="2.6" fill="#FACC15"/>
      </svg>
      <span className={cn('text-lg', light ? "text-white" : "text-navy")}>
        TeleTweet<span className="text-primary">.</span>
      </span>
    </span>
  );
}
