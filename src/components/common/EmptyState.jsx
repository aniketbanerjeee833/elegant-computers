export default function EmptyState({ icon: Icon = null, title = "Nothing found", text = "", action = null }) {
  return (
    <div
      data-testid="empty-state"
      className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-ink/15 bg-white px-8 py-20 text-center"
    >
      {Icon && (
        <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-volt/10 text-volt">
          <Icon className="h-6 w-6" />
        </div>
      )}
      <h3 className="font-display text-lg font-bold text-ink">{title}</h3>
      {text && <p className="mt-2 max-w-sm text-sm text-slate-600">{text}</p>}
      {action && <div className="mt-6">{action}</div>}
    </div>
  );
}
