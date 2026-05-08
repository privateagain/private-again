export default function CheckItem({ item, checked, onToggle }) {
  return (
    <li>
      <button
        onClick={() => onToggle(item.id)}
        className={`
          w-full flex items-start gap-3.5 px-5 py-3.5 text-left
          border-b border-border last:border-0
          transition-colors duration-100
          hover:bg-surface2
          ${checked ? 'opacity-60' : ''}
        `}
        aria-pressed={checked}
      >
        <div className={`cb ${checked ? 'checked' : ''}`} aria-hidden="true" />
        <div className="flex-1 min-w-0">
          <p className={`text-[14px] leading-[1.45] ${checked ? 'line-through text-muted2' : 'text-stone'}`}>
            {item.text}
          </p>
          {item.sub && (
            <p className="text-[12px] text-muted2 mt-1 leading-[1.5]">
              {item.sub}
            </p>
          )}
        </div>
      </button>
    </li>
  )
}
