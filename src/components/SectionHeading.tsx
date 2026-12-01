export default function SectionHeading({ frame, title }: { frame: string; title: string }) {
  return (
    <div className="mb-12">
      <div className="font-mono text-xs tracking-[0.3em] text-accent uppercase mb-3">
        Frame {frame}
      </div>
      <h2 className="font-display text-4xl md:text-5xl font-semibold uppercase tracking-wide">{title}</h2>
    </div>
  );
}
