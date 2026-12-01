import Image from "next/image";
import { siteContent, Shot } from "../content/site";
import SectionHeading from "./SectionHeading";

function Placeholder({ index }: { index: number }) {
  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-[linear-gradient(135deg,#1a1814_0%,#121212_50%,#1d1a14_100%)] text-foreground/25">
      <svg className="w-10 h-10" fill="none" stroke="currentColor" strokeWidth={1.25} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 8.5A2.5 2.5 0 015.5 6h1.6l1.2-2h7.4l1.2 2h1.6A2.5 2.5 0 0121 8.5v9a2.5 2.5 0 01-2.5 2.5h-13A2.5 2.5 0 013 17.5v-9z" />
        <circle cx="12" cy="13" r="3.75" />
      </svg>
      <span className="font-mono text-[10px] tracking-[0.3em]">DSC_{String(index + 1).padStart(4, "0")}</span>
    </div>
  );
}

export default function Gallery() {
  return (
    <section id="portfolio" className="w-full py-24">
      <SectionHeading frame="01" title="Portfolio" />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 auto-rows-[260px] gap-3">
        {siteContent.gallery.map((shot: Shot, index: number) => (
          <figure
            key={index}
            className={`group relative overflow-hidden bg-foreground/5 ${shot.wide ? "sm:col-span-2" : ""} ${shot.tall ? "row-span-2" : ""}`}
          >
            {shot.src ? (
              <Image
                src={shot.src}
                alt={`${shot.title}: ${shot.caption}`}
                fill
                sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
            ) : (
              <Placeholder index={index} />
            )}
            <figcaption className="absolute inset-x-0 bottom-0 p-5 bg-gradient-to-t from-black/85 to-transparent translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
              <div className="font-display text-xl uppercase tracking-wide">{shot.title}</div>
              <div className="text-sm text-foreground/70">{shot.caption}</div>
              {shot.exif && <div className="mt-2 font-mono text-[11px] text-accent tracking-wider">{shot.exif}</div>}
            </figcaption>
          </figure>
        ))}
      </div>

      {siteContent.socials.instagramPhoto && (
        <div className="mt-10 text-center">
          <a
            href={siteContent.socials.instagramPhoto}
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono text-sm tracking-widest uppercase text-foreground/70 hover:text-accent transition-colors"
          >
            More on Instagram @shots.by.nate_ →
          </a>
        </div>
      )}
    </section>
  );
}
