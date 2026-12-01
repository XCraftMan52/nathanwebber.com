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
        <div className="md:w-2/5 grid grid-cols-2 gap-px bg-foreground/10 self-start">
          {stats.map((stat) => (
            <div key={stat.label} className="bg-background p-6">
              <div className="font-display text-4xl font-bold text-accent">{stat.value}</div>
              <div className="mt-2 text-sm text-foreground/60">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
