import Image from "next/image";
import { siteContent, Shot } from "../content/site";
import SectionHeading from "./SectionHeading";

export default function Gallery() {
  return (
    <section id="portfolio" className="w-full py-24">
      <SectionHeading frame="01" title="Portfolio" />

      {/* Masonry columns keep every photo at its native aspect ratio */}
      <div className="columns-1 sm:columns-2 lg:columns-3 gap-3">
        {siteContent.gallery.map((shot: Shot, index: number) => (
          <figure key={index} className="group relative mb-3 overflow-hidden break-inside-avoid bg-foreground/5">
            <Image
              src={shot.src}
              alt={`${shot.title}: ${shot.caption}`}
              width={shot.width}
              height={shot.height}
              sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
              className="w-full h-auto transition-transform duration-700 group-hover:scale-105"
            />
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
