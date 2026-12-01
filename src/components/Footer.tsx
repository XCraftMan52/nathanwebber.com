import { siteContent } from "../content/site";

export default function Footer() {
  return (
    <footer className="w-full py-8 border-t border-foreground/10 flex flex-col sm:flex-row items-center justify-center gap-2 mt-auto font-mono text-xs tracking-widest text-foreground/50 uppercase">
      <p>© {new Date().getFullYear()} {siteContent.name}</p>
      <span className="hidden sm:inline">·</span>
      <p>{siteContent.handle} · {siteContent.location}</p>
    </footer>
  );
}
