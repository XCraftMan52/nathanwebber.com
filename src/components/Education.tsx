import { siteContent, Education as EdType } from "../content/site";
import SectionHeading from "./SectionHeading";

export default function Education() {
    return (
        <section id="education" className="w-full py-24 border-t border-foreground/10">
            <SectionHeading frame="06" title="Education" />

            <div className="space-y-12">
                {siteContent.education.map((ed: EdType, index: number) => (
                    <div key={index} className="flex flex-col md:flex-row gap-4 md:gap-8 group">
                        <div className="md:w-1/4 font-mono text-sm tracking-wider text-foreground/50">
                            {ed.dates}
                        </div>
                        <div className="md:w-3/4 border-l border-foreground/10 pl-6 group-hover:border-accent transition-colors">
                            <h3 className="text-xl font-semibold group-hover:text-accent transition-colors">{ed.school}</h3>
                            <div className="text-foreground/60 mb-4">{ed.degree}</div>
                            <ul className="list-disc list-outside ml-4 space-y-2 text-foreground/75">
                                {ed.highlights.map((highlight: string, idx: number) => (
                                    <li key={idx} className="pl-2">{highlight}</li>
                                ))}
                            </ul>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}
