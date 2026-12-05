export default function Marquee({ items = [], dark = true, className = "" }) {
  const row = (ariaHidden) => (
    <div aria-hidden={ariaHidden} className="flex w-max shrink-0 items-center">
      {items.map((item, i) => (
        <span key={`${item}-${i}`} className="flex items-center">
          <span
            className={`whitespace-nowrap px-8 font-mono text-xs font-semibold uppercase tracking-wider2 sm:text-sm ${
              i % 2 === 0 ? (dark ? "text-slate-400" : "text-slate-500") : dark ? "text-electric" : "text-volt"
            }`}
          >
            {item}
          </span>
          <svg width="10" height="10" viewBox="0 0 10 10" aria-hidden="true" className="fill-electric/50">
            <rect x="2" y="2" width="6" height="6" transform="rotate(45 5 5)" />
          </svg>
        </span>
      ))}
    </div>
  );

  return (
    <div
      className={`mask-fade-x overflow-hidden border-y py-5 ${
        dark ? "border-white/5 bg-obsidian" : "border-ink/10 bg-stone-50"
      } ${className}`}
    >
      <div className="flex w-max animate-marquee hover:[animation-play-state:paused]">
        {row(false)}
        {row(true)}
      </div>
    </div>
  );
}
