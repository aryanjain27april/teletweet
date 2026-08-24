import { Sparkles } from "lucide-react";

export function OfferBar() {
  const message = "Special offer — 10% OFF Bulk SMS. Use code SMS10";

  return (
    <div className="bg-primary text-white">
      <div className="container-tight flex h-9 items-center justify-center gap-2 text-xs font-medium">
        <Sparkles className="h-3.5 w-3.5 text-accent" aria-hidden="true"/>
        <span>{message}</span>
      </div>
    </div>
  );
}