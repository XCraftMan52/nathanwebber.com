import { siteContent } from "../content/site";
import SectionHeading from "./SectionHeading";
import Timeline from "./Timeline";

export default function Athletics() {
  return (
    <section id="athletics" className="w-full py-24 border-t border-foreground/10">
      <SectionHeading frame="04" title="Athletics & Leadership" />
      <Timeline items={siteContent.activities} />
    </section>
  );
}
