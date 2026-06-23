"use client";

import { Wand2 } from "lucide-react";

import { templates } from "@/lib/templates";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

type TemplateCarouselProps = {
  onSelect: (starter: string) => void;
};

export function TemplateCarousel({ onSelect }: TemplateCarouselProps) {
  return (
    <section aria-label="Preset templates" className="space-y-3">
      <div className="flex items-center justify-between gap-3">
        <h2 className="text-sm font-bold uppercase tracking-normal text-muted-foreground">Templates</h2>
        <Wand2 className="size-4 text-gold-300" />
      </div>
      <div className="-mx-4 flex snap-x gap-3 overflow-x-auto px-4 pb-2 [scrollbar-width:none]">
        {templates.map((template) => (
          <button
            className="min-w-64 snap-start text-left transition hover:-translate-y-0.5"
            key={template.id}
            onClick={() => onSelect(template.starter)}
            type="button"
          >
            <Card className="h-full bg-card/70">
              <CardHeader>
                <CardTitle>{template.title}</CardTitle>
                <CardDescription>{template.description}</CardDescription>
              </CardHeader>
            </Card>
          </button>
        ))}
      </div>
    </section>
  );
}
