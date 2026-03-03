export default function SectionHeading({ eyebrow, title, subtitle }) {
  return (
    <div className="mb-8 md:mb-10">
      <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-cyan-300/80">{eyebrow}</p>
      <h2 className="text-2xl font-bold text-slate-100 sm:text-3xl md:text-4xl">{title}</h2>
      {subtitle ? <p className="mt-3 max-w-2xl text-sm text-slate-300 sm:text-base">{subtitle}</p> : null}
    </div>
  );
}
