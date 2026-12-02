import Image from "next/image";
import { siteContent } from "../content/site";
import SectionHeading from "./SectionHeading";

const stats = [
  { value: "3x", label: "National Championship Competitor" },
  { value: "4x", label: "Varsity Throws MVP" },
  { value: "150+", label: "Eagle Project Volunteer Hours" },
  { value: "86+", label: "Track Hurdles Restored" },
];

export default function About() {
  return (
    <section id="about" className="w-full py-24 border-t border-foreground/10">
      <SectionHeading frame="02" title="Behind the Lens" />
      <div className="flex flex-col md:flex-row gap-12">
        <div className="md:w-3/5 space-y-6 text-foreground/80 text-lg leading-relaxed">
          <p>
            I&apos;m {siteContent.name}, a student-athlete, Eagle Scout, and the photographer behind{" "}
            <span className="text-accent">{siteContent.handle}</span>. I shoot live-action sports for varsity
            athletics, tournaments, and senior ceremonies around {siteContent.location}.
          </p>
          <p>
            As an All-American hammer thrower and four-season varsity captain, I know the moments that matter
            on the field because I compete in them. That instinct for timing shows up in every frame, from
            fast-action tracking to low-light stadium nights.
          </p>
          <p>
            Off the field I lead youth programs at Camp Yawgoog and serve as Vice Chief of Program for Tulpe
            Lodge, Order of the Arrow. I bring the same work ethic and attention to detail to every client shoot.
          </p>
        </div>
        {siteContent.portrait && (
          <div className="md:w-2/5 self-start viewfinder p-3">
            <span className="vf-tr" />
            <span className="vf-bl" />
            <Image
              src={siteContent.portrait}
              alt={`Portrait of ${siteContent.name}`}
              width={1200}
              height={1500}
              sizes="(min-width: 768px) 40vw, 100vw"
              className="w-full h-auto"
            />
          </div>
        )}
      </div>

      <div className="mt-16 grid grid-cols-2 md:grid-cols-4 border-y border-foreground/10 divide-foreground/10 max-md:[&>*:nth-child(odd)]:border-r max-md:[&>*:nth-child(-n+2)]:border-b md:divide-x">
        {stats.map((stat) => (
          <div key={stat.label} className="py-8 px-4 text-center border-foreground/10">
            <div className="font-display text-5xl md:text-6xl font-bold text-accent">{stat.value}</div>
            <div className="mt-3 font-mono text-[11px] uppercase tracking-[0.2em] text-foreground/60">{stat.label}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
