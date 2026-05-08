import { useState } from 'react'
import CheckItem from './CheckItem'

function ProgressRing({ completed, total }) {
  const size = 52
  const sw = 3
  const r = (size - sw * 2) / 2
  const circ = 2 * Math.PI * r
  const offset = circ * (1 - (total > 0 ? completed / total : 0))
  const done = completed === total && total > 0

  return (
    <svg width={size} height={size} aria-hidden="true" className="flex-shrink-0">
      <circle cx={size / 2} cy={size / 2} r={r} stroke="#DDD9D0" strokeWidth={sw} fill="none" />
      <circle
        cx={size / 2} cy={size / 2} r={r}
        stroke="#2D5A3D" strokeWidth={sw} fill="none"
        strokeDasharray={circ} strokeDashoffset={offset}
        strokeLinecap="round"
        transform={`rotate(-90 ${size / 2} ${size / 2})`}
        style={{ transition: 'stroke-dashoffset 0.4s ease' }}
      />
      <text
        x="50%" y="50%" textAnchor="middle" dominantBaseline="central"
        fontSize="10" fontFamily="DM Mono, monospace"
        fill={done ? '#2D5A3D' : '#6B6760'}
      >
        {completed}/{total}
      </text>
    </svg>
  )
}

export default function SectionCard({ layer, checkedItems, onToggle, initiallyOpen }) {
  const [open, setOpen] = useState(initiallyOpen ?? false)
  const completedCount = layer.items.filter(i => checkedItems.has(i.id)).length

  return (
    <div className={`rounded-[10px] border overflow-hidden mb-3 bg-surface ${
      layer.primary ? 'border-sage-border' : 'border-border'
    }`}>

      <button
        onClick={() => setOpen(v => !v)}
        className="w-full flex items-center gap-4 px-5 py-4 text-left hover:bg-surface2 transition-colors"
        aria-expanded={open}
      >
        <div className="flex-1 min-w-0">
          <p className="font-mono text-[10px] tracking-[0.1em] uppercase text-muted2 mb-1">
            Section {layer.number}
          </p>
          <h2 className={`font-medium leading-tight text-stone ${layer.primary ? 'text-[17px]' : 'text-[15px]'}`}>
            {layer.title}
          </h2>
        </div>

        <div className="flex items-center gap-3 flex-shrink-0">
          <ProgressRing completed={completedCount} total={layer.items.length} />
          <svg
            width="14" height="14" viewBox="0 0 24 24" fill="none"
            stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
            aria-hidden="true"
            className={`text-muted2 transition-transform duration-200 ${open ? 'rotate-180' : ''}`}
          >
            <polyline points="6 9 12 15 18 9" />
          </svg>
        </div>
      </button>

      {open && (
        <>
          <div className="px-5 py-3 border-t border-b border-sage-border bg-sage-light">
            <p className="text-[13px] text-muted leading-[1.55]">{layer.description}</p>
          </div>
          <ul className="list-none m-0 p-0">
            {layer.items.map(item => (
              <CheckItem
                key={item.id}
                item={item}
                checked={checkedItems.has(item.id)}
                onToggle={onToggle}
              />
            ))}
          </ul>
        </>
      )}
    </div>
  )
}
