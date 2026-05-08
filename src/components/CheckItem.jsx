import { useState } from 'react'

export default function CheckItem({ item, checked, onToggle }) {
  const [helpOpen, setHelpOpen] = useState(false)

  return (
    <li className="border-b border-border last:border-0">
      <div
        className={`flex items-start gap-3.5 px-5 py-3.5 cursor-pointer hover:bg-surface2 transition-colors ${checked ? 'opacity-55' : ''}`}
        onClick={() => onToggle(item.id)}
      >
        <div className={`cb ${checked ? 'checked' : ''}`} aria-hidden="true" />
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-3">
            <p className={`text-[14px] leading-[1.45] ${checked ? 'line-through text-muted2' : 'text-stone'}`}>
              {item.text}
            </p>
            {item.help && (
              <button
                onClick={e => { e.stopPropagation(); setHelpOpen(v => !v) }}
                aria-label="Show help"
                aria-expanded={helpOpen}
                className={`flex-shrink-0 w-5 h-5 rounded-full border text-[11px] font-mono font-medium transition-colors ${
                  helpOpen
                    ? 'bg-sage text-white border-sage'
                    : 'text-muted2 border-border2 hover:border-sage hover:text-sage'
                }`}
              >
                ?
              </button>
            )}
          </div>
        </div>
      </div>
      {helpOpen && (
        <p className="text-[12px] text-muted leading-[1.6] px-5 pb-3.5 -mt-1 pl-[52px]">
          {item.help}
        </p>
      )}
    </li>
  )
}
