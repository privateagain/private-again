import { useState } from 'react'
import CheckItem from './CheckItem'

const icons = {
  flag: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z" />
      <line x1="4" y1="22" x2="4" y2="15" />
    </svg>
  ),
  eye: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  ),
  heart: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
    </svg>
  ),
  file: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
      <polyline points="14 2 14 8 20 8" />
      <line x1="16" y1="13" x2="8" y2="13" />
      <line x1="16" y1="17" x2="8" y2="17" />
    </svg>
  ),
  phone: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="5" y="2" width="14" height="20" rx="2" ry="2" />
      <line x1="12" y1="18" x2="12.01" y2="18" />
    </svg>
  ),
  lock: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
      <path d="M7 11V7a5 5 0 0 1 10 0v4" />
    </svg>
  ),
  users: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
      <path d="M16 3.13a4 4 0 0 1 0 7.75" />
    </svg>
  ),
  card: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="1" y="4" width="22" height="16" rx="2" ry="2" />
      <line x1="1" y1="10" x2="23" y2="10" />
    </svg>
  ),
}

export default function SectionCard({ section, checkedItems, onToggle, initiallyOpen }) {
  const [open, setOpen] = useState(initiallyOpen ?? false)
  const completedCount = section.items.filter(i => checkedItems.has(i.id)).length
  const pct = Math.round((completedCount / section.items.length) * 100)

  const isUrgent = section.urgent

  return (
    <div className={`rounded-[10px] border overflow-hidden mb-3 ${
      isUrgent ? 'border-danger-border' : 'border-border'
    } bg-surface`}>

      {/* Header */}
      <button
        onClick={() => setOpen(v => !v)}
        className={`w-full flex items-center justify-between gap-3 px-5 py-4 text-left transition-colors duration-100 ${
          isUrgent
            ? open ? 'bg-danger-light hover:bg-[#efe0e0]' : 'bg-danger-light hover:bg-[#efe0e0]'
            : 'hover:bg-surface2'
        }`}
        aria-expanded={open}
      >
        <div className="flex items-center gap-3 flex-1 min-w-0">
          <span className={`${isUrgent ? 'text-danger' : 'text-muted'}`}>
            {icons[section.icon]}
          </span>
          <div className="min-w-0">
            <div className={`text-[15px] font-medium leading-[1.3] ${isUrgent ? 'text-danger' : 'text-stone'}`}>
              {section.title}
            </div>
            <div className="text-[12px] text-muted2 mt-0.5">{section.subtitle}</div>
          </div>
        </div>

        <div className="flex items-center gap-2.5 flex-shrink-0">
          {isUrgent && !open && (
            <span className="font-mono text-[10px] tracking-[0.06em] uppercase text-danger bg-danger-light border border-danger-border rounded-full px-2 py-0.5">
              Do first
            </span>
          )}
          <span className="font-mono text-[11px] text-muted2">{completedCount}/{section.items.length}</span>
          <svg
            width="12" height="12" viewBox="0 0 24 24" fill="none"
            stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
            aria-hidden="true"
            className={`text-muted2 transition-transform duration-200 ${open ? 'rotate-180' : ''}`}
          >
            <polyline points="6 9 12 15 18 9" />
          </svg>
        </div>
      </button>

      {/* Body */}
      {open && (
        <>
          {/* Section warning note */}
          {section.note && (
            <div className="text-[13px] text-warn bg-warn-light border-b border-warn-border px-5 py-3 leading-[1.55]">
              {section.note}
            </div>
          )}

          {/* Mini progress bar */}
          <div className="sec-progress-bar border-t border-border">
            <div className="sec-progress-fill" style={{ width: `${pct}%` }} />
          </div>

          {/* Items */}
          <ul className="list-none m-0 p-0">
            {section.items.map(item => (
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
