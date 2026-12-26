"use client";

import { Reveal } from "@/components/reveal";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { useI18n } from "@/lib/i18n/context";

export function FaqSection() {
  const { t } = useI18n();
  const F = t.landing.faq;

  return (
    <section id="faq" className="border-b border-border/50">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 py-20 sm:px-8 lg:grid-cols-[1fr_1.6fr] lg:gap-20 lg:px-10 lg:py-28">
        <Reveal className="lg:sticky lg:top-28 lg:self-start">
          <h2 className="font-serif text-3xl leading-snug tracking-tight sm:text-4xl">{F.title}</h2>
          <p className="mt-6 max-w-md text-lg leading-relaxed text-muted-foreground">{F.lead}</p>
          <div className="mt-8 h-px w-20 bg-gradient-to-r from-primary/70 to-transparent" aria-hidden />
        </Reveal>

        <Reveal delay={0.1}>
          <Accordion defaultValue={["advice"]} className="border-y border-border/70">
            {Object.entries(F.items).map(([id, item], i) => (
              <AccordionItem key={id} value={id} className="border-border/70">
                <AccordionTrigger className="gap-5 py-5 text-base leading-relaxed hover:text-primary hover:no-underline sm:text-lg **:data-[slot=accordion-trigger-icon]:mt-1.5">
                  <span className="mt-1 w-6 shrink-0 font-mono text-xs leading-5 text-primary" aria-hidden>
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span>{item.q}</span>
                </AccordionTrigger>
                <AccordionContent className="pb-6 pl-11 pr-8 text-base leading-relaxed text-muted-foreground">
                  <p>{item.a}</p>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </Reveal>
      </div>
    </section>
  );
}
