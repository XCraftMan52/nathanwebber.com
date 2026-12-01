import { siteContent } from "../content/site";

const instagramIcon = (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={1.75} viewBox="0 0 24 24">
    <rect x="3" y="3" width="18" height="18" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.5" cy="6.5" r="0.75" fill="currentColor" />
  </svg>
);

export default function Contact() {
  const email = siteContent.socials.email?.replace("mailto:", "");

  return (
    <section id="contact" className="w-full py-24 border-t border-foreground/10">
      <div className="viewfinder max-w-3xl mx-auto text-center px-6 py-16 sm:px-12">
        <span className="vf-tr" />
        <span className="vf-bl" />
        <div className="font-mono text-xs tracking-[0.3em] text-accent uppercase mb-3">Frame 07</div>
        <h2 className="font-display text-4xl md:text-6xl font-semibold uppercase tracking-wide mb-6">Book a Shoot</h2>
        <p className="text-foreground/75 text-lg mb-10">
          Varsity games, tournaments, senior nights, or a private photo package. Send me the date and
          the event and I&apos;ll get back to you with coverage options.
        </p>

        {siteContent.socials.email && (
          <a
            href={siteContent.socials.email}
            className="inline-block px-8 py-4 bg-foreground text-background font-medium uppercase tracking-widest text-sm hover:bg-accent transition-colors"
          >
            {email}
          </a>
        )}

        <div className="mt-10 flex flex-col sm:flex-row justify-center gap-6 font-mono text-sm">
          {siteContent.socials.instagramPhoto && (
            <a href={siteContent.socials.instagramPhoto} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 text-foreground/70 hover:text-accent transition-colors">
              {instagramIcon}
              <span>@shots.by.nate_</span>
              <span className="text-foreground/40">· Photography</span>
            </a>
          )}
          {siteContent.socials.instagramAthletics && (
            <a href={siteContent.socials.instagramAthletics} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 text-foreground/70 hover:text-accent transition-colors">
              {instagramIcon}
              <span>@webber_throws</span>
              <span className="text-foreground/40">· Athletics</span>
            </a>
          )}
        </div>
      </div>
    </section>
  );
}
