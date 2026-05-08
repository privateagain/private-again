export default function ProgressBar({ completed, total }) {
  const pct = total > 0 ? Math.round((completed / total) * 100) : 0

  return (
    <div className="mb-6">
      <div className="flex justify-between items-baseline mb-2.5">
        <span className="text-[13px] text-muted">
          {completed === 0
            ? `0 of ${total} items reviewed`
            : completed === total
            ? 'All items reviewed'
            : `${completed} of ${total} items reviewed`}
        </span>
        <span className="font-mono text-[13px] text-muted2">{pct}%</span>
      </div>
      <div className="h-1 bg-border rounded-full overflow-hidden">
        <div
          className="h-full bg-sage rounded-full transition-all duration-500 ease-out"
          style={{ width: `${pct}%` }}
          role="progressbar"
          aria-valuenow={completed}
          aria-valuemin={0}
          aria-valuemax={total}
        />
      </div>
    </div>
  )
}
