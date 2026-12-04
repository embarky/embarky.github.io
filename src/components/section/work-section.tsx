/* eslint-disable @next/next/no-img-element */
import { useState } from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { DATA } from "@/data/resume";
import { ChevronDown, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";
import Markdown from "react-markdown";
import { mdComponents } from "@/components/md-components";

function LogoImage({ src, alt }: { src: string; alt: string }) {
  const [imageError, setImageError] = useState(false);

  if (!src || imageError) {
    return (
      <div className="size-8 md:size-10 p-1 border rounded-full shadow ring-2 ring-border bg-muted flex-none" />
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      className="size-8 md:size-10 p-1 border rounded-full shadow ring-2 ring-border overflow-hidden object-contain flex-none"
      onError={() => setImageError(true)}
    />
  );
}

type Work = (typeof DATA.work)[number];

// Roles at the same company are shown as one entry, newest role first.
function groupByCompany(items: readonly Work[]) {
  const groups: { company: string; roles: Work[] }[] = [];
  for (const w of items) {
    const g = groups.find((x) => x.company === w.company);
    if (g) g.roles.push(w);
    else groups.push({ company: w.company, roles: [w] });
  }
  return groups;
}

const endOf = (w: Work) => w.end ?? DATA.sections.work.presentLabel;

export default function WorkSection() {
  const groups = groupByCompany(DATA.work);
  return (
    <Accordion type="single" collapsible className="w-full grid gap-6">
      {groups.map(({ company, roles }) => {
        const first = roles[0];
        const last = roles[roles.length - 1];
        const multi = roles.length > 1;
        return (
          <AccordionItem key={company} value={company} className="w-full border-b-0 grid gap-2">
            <AccordionTrigger className="hover:no-underline p-0 cursor-pointer transition-colors rounded-none group [&>svg]:hidden">
              <div className="flex items-center gap-x-3 justify-between w-full text-left">
                <div className="flex items-center gap-x-3 flex-1 min-w-0">
                  <LogoImage src={first.logoUrl} alt={company} />
                  <div className="flex-1 min-w-0 gap-0.5 flex flex-col">
                    <div className="font-semibold leading-none flex items-center gap-2">
                      {company}
                      <span className="relative inline-flex items-center w-3.5 h-3.5">
                        <ChevronRight
                          className={cn(
                            "absolute h-3.5 w-3.5 shrink-0 text-muted-foreground stroke-2 transition-all duration-300 ease-out",
                            "translate-x-0 opacity-0",
                            "group-hover:translate-x-1 group-hover:opacity-100",
                            "group-data-[state=open]:opacity-0 group-data-[state=open]:translate-x-0"
                          )}
                        />
                        <ChevronDown
                          className={cn(
                            "absolute h-3.5 w-3.5 shrink-0 text-muted-foreground stroke-2 transition-all duration-200",
                            "opacity-0 rotate-0",
                            "group-data-[state=open]:opacity-100 group-data-[state=open]:rotate-180"
                          )}
                        />
                      </span>
                    </div>
                    <div className="font-sans text-sm text-muted-foreground">
                      {roles.map((r) => r.title).join(" · ")}
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-1 text-xs tabular-nums text-muted-foreground text-right flex-none">
                  <span>
                    {last.start} – {endOf(first)}
                  </span>
                </div>
              </div>
            </AccordionTrigger>
            <AccordionContent className="p-0 ml-13 text-xs sm:text-sm text-muted-foreground grid gap-3">
              {roles.map((r) => (
                <div key={r.title}>
                  {multi && (
                    <div className="flex justify-between gap-2 font-medium text-foreground">
                      <span>{r.title}</span>
                      <span className="text-xs tabular-nums text-muted-foreground font-normal">
                        {r.start} – {endOf(r)}
                      </span>
                    </div>
                  )}
                  <div className="[&_ul]:list-disc [&_ul]:pl-4 [&_li]:mt-1">
                    <Markdown components={mdComponents}>{r.description}</Markdown>
                  </div>
                </div>
              ))}
            </AccordionContent>
          </AccordionItem>
        );
      })}
    </Accordion>
  );
}
