import { siteContent } from "../content/site";
import SectionHeading from "./SectionHeading";
import Timeline from "./Timeline";

export default function Experience() {
  return (
    <section id="experience" className="w-full py-24 border-t border-foreground/10">
      <SectionHeading frame="03" title="Experience" />
      <Timeline items={siteContent.experience} />
    </section>
  );
}
