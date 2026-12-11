import { Link } from "@tanstack/react-router";
import { ArrowRight, FileText, Image as ImageIcon, Music4, Video } from "lucide-react";
import type { LucideIcon } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { MODULES, MODULE_ORDER } from "@/lib/aura/modules";
import type { ModuleKey } from "@/lib/aura/types";

const ICONS: Record<ModuleKey, LucideIcon> = {
  image: ImageIcon,
  video: Video,
  audio: Music4,
  document: FileText,
};

export function ModuleCards() {
  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
      {MODULE_ORDER.map((key) => {
        const meta = MODULES[key];
        const Icon = ICONS[key];

        return (
          <article
            key={key}
            className="glass panel-shadow group flex flex-col rounded-2xl p-6 transition-transform duration-300 hover:-translate-y-1"
          >
            <span className="aura-gradient flex size-11 items-center justify-center rounded-xl">
              <Icon className="size-5 text-background" aria-hidden="true" />
            </span>
            <h3 className="mt-5 text-base font-semibold">{meta.name}</h3>
            <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
              {meta.blurb}
            </p>
            <div className="mt-4 flex flex-wrap gap-1.5">
              {meta.formats.map((format) => (
                <Badge key={format} variant="secondary" className="font-mono text-[0.65rem]">
                  {format}
                </Badge>
              ))}
            </div>
            <p className="mt-3 text-xs text-muted-foreground">Up to {meta.maxSizeMB} MB</p>
            <Button asChild variant="secondary" size="sm" className="mt-5 justify-between">
              <Link to="/analyze/$module" params={{ module: key }}>
                Analyze Now
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
            </Button>
          </article>
        );
      })}
    </div>
  );
}
