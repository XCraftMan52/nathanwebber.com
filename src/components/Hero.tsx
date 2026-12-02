import Image from "next/image";
import { siteContent } from "../content/site";

export default function Hero() {
  const firstName = siteContent.name.split(" ")[0];
  const lastName = siteContent.name.split(" ").slice(1).join(" ");

  return (
    <section id="hero" className="relative w-full min-h-screen flex items-center overflow-hidden px-6 sm:px-12">
      {siteContent.heroImage ? (
        <Image src={siteContent.heroImage} alt="" fill priority sizes="100vw" className="object-cover object-[center_30%] opacity-45" />
      ) : (
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_70%_30%,#2a2418_0%,#0a0a0a_60%)]" />
      )}
      <div className="absolute inset-0 bg-gradient-to-b from-background/30 via-transparent to-background" />
      <div className="absolute inset-0 bg-gradient-to-r from-background/80 via-background/30 to-transparent" />

      <div className="viewfinder relative my-28 w-full max-w-6xl mx-auto px-6 py-16 sm:px-14 sm:py-24">
        <span className="vf-tr" />
        <span className="vf-bl" />

        <div className="flex items-center justify-between font-mono text-xs tracking-widest text-foreground/70 mb-10">
          <span className="flex items-center gap-2">
            <span className="rec-dot inline-block w-2.5 h-2.5 rounded-full bg-accent-secondary" />
            REC
          </span>
          <span className="hidden sm:inline">{siteContent.location.toUpperCase()}</span>
          {siteContent.heroExif && <span className="hidden sm:inline">{siteContent.heroExif}</span>}
        </div>

        <p className="font-mono text-sm tracking-[0.3em] text-accent uppercase mb-6">{siteContent.handle}</p>
        <h1 className="font-display text-6xl sm:text-8xl lg:text-9xl font-bold uppercase leading-[0.95] tracking-tight">
          {firstName}
          <br />
          <span className="text-foreground/40">{lastName}</span>
        </h1>
        <p className="mt-8 text-lg sm:text-xl text-foreground/80 max-w-2xl font-light">
          {siteContent.headline}
        </p>
        <p className="mt-2 text-accent">{siteContent.currently}</p>

        <div className="pt-10 flex flex-wrap gap-4">
          <a href="#portfolio" className="px-8 py-4 bg-foreground text-background font-medium uppercase tracking-widest text-sm hover:bg-accent transition-colors">
            View Portfolio
          </a>
          <a href="#contact" className="px-8 py-4 border border-foreground/30 hover:border-accent hover:text-accent transition-colors font-medium uppercase tracking-widest text-sm">
            Book a Shoot
          </a>
        </div>
      </div>
    </section>
  );
}
