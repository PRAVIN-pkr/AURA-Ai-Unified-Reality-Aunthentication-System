import { ShieldAlert } from "lucide-react";

import { DISCLAIMER } from "@/lib/aura/types";
import { cn } from "@/lib/utils";

export function DisclaimerNotice({ className }: { className?: string }) {
  return (
    <aside
      className={cn(
        "flex gap-3 rounded-2xl border border-warning/40 bg-warning/10 p-5 text-sm leading-relaxed",
        className,
      )}
      aria-label="Screening disclaimer"
    >
      <ShieldAlert className="mt-0.5 size-5 shrink-0 text-warning" aria-hidden="true" />
      <p className="text-foreground/90">
        <span className="font-semibold text-warning">Screening &amp; decision-support only. </span>
        {DISCLAIMER}
      </p>
    </aside>
  );
}
