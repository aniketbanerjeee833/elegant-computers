import Reveal from "./Reveal";

export default function SectionHeading({
  index = "01",
  eyebrow,
  title,
  description,
  theme = "dark",
  align = "left",
  action = null,
}) {
  const dark = theme === "dark";
  return (
    <div
      className={`flex flex-col gap-6 md:flex-row md:items-end md:justify-between ${
        align === "center" ? "md:flex-col md:items-center text-center" : ""
      }`}
    >
      <Reveal className={align === "center" ? "max-w-2xl" : "max-w-2xl"}>
        <p className="flex items-center gap-3 font-mono text-xs font-semibold uppercase tracking-wider2 text-electric">
          <span aria-hidden="true" className={`h-px w-8 ${dark ? "bg-electric/60" : "bg-volt/60"}`} />
          {index} — {eyebrow}
        </p>
        <h2
          className={`mt-4 font-display text-2xl font-bold leading-[1.12] tracking-tight sm:text-3xl lg:text-4xl ${
            dark ? "text-white" : "text-ink"
          }`}
        >
          {title}
        </h2>
        {description && (
          <p className={`mt-4 max-w-xl text-sm leading-relaxed sm:text-base ${dark ? "text-slate-400" : "text-slate-600"}`}>
            {description}
          </p>
        )}
      </Reveal>
      {action && (
        <Reveal delay={0.1} className="shrink-0">
          {action}
        </Reveal>
      )}
    </div>
  );
}
