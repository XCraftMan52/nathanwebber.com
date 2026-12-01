import { Experience } from "../content/site";

export default function Timeline({ items }: { items: Experience[] }) {
  return (
    <div className="space-y-12">
      {items.map((exp, index) => (
        <div key={index} className="flex flex-col md:flex-row gap-4 md:gap-8 group">
          <div className="md:w-1/4 font-mono text-sm tracking-wider text-foreground/50">
            {exp.dates}
          </div>
          <div className="md:w-3/4 border-l border-foreground/10 pl-6 group-hover:border-accent transition-colors">
            <h3 className="text-xl font-semibold group-hover:text-accent transition-colors">{exp.role}</h3>
            <div className="text-foreground/60 mb-4">{exp.company}</div>
            <ul className="list-disc list-outside ml-4 space-y-2 text-foreground/75">
              {exp.bullets.map((bullet, idx) => (
                <li key={idx} className="pl-2">{bullet}</li>
              ))}
            </ul>
            {exp.tags && (
              <div className="flex flex-wrap gap-2 mt-5">
                {exp.tags.map((tag, idx) => (
                  <span key={idx} className="px-3 py-1 font-mono text-xs uppercase tracking-wider text-foreground/70 border border-foreground/15">
                    {tag}
                  </span>
                ))}
              </div>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}
