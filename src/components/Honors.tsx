import { siteContent } from "../content/site";
import SectionHeading from "./SectionHeading";

export default function Honors() {
  return (
    <section id="honors" className="w-full py-24 border-t border-foreground/10">
      <SectionHeading frame="05" title="Honors & Skills" />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-foreground/10 mb-16">
        {siteContent.awards.map((award, index) => (
          <div key={index} className="bg-background p-6 hover:bg-foreground/[0.03] transition-colors">
            <div className="font-mono text-xs tracking-widest text-accent">{award.year}</div>
            <div className="mt-3 text-lg font-semibold">{award.title}</div>
            <div className="mt-1 text-sm text-foreground/60">{award.org}</div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        {siteContent.skills.map((group) => (
          <div key={group.label}>
            <h3 className="font-mono text-xs tracking-[0.3em] uppercase text-foreground/50 mb-4">{group.label}</h3>
            <div className="flex flex-wrap gap-2">
              {group.items.map((item) => (
                <span key={item} className="px-3 py-1.5 text-sm text-foreground/80 border border-foreground/15">
                  {item}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
