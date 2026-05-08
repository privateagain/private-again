import { useEffect } from 'react'

function clearData() {
  try {
    localStorage.clear()
    sessionStorage.clear()
    if ('caches' in window) {
      caches.keys().then(keys => keys.forEach(key => caches.delete(key)))
    }
  } catch (_) {}
}

function safeExit() {
  clearData()
  window.close()
  // Fallback if window.close() is blocked
  setTimeout(() => window.location.replace('https://google.com'), 300)
}

export default function ExitButton() {
  useEffect(() => {
    // Keyboard shortcut
    const onKey = (e) => { if (e.key === 'Escape') safeExit() }
    window.addEventListener('keydown', onKey)

    // bfcache: if browser restores this page via back button, redirect immediately
    const onPageShow = (e) => {
      if (e.persisted) {
        clearData()
        window.location.replace('https://google.com')
      }
    }
    window.addEventListener('pageshow', onPageShow)

    return () => {
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('pageshow', onPageShow)
    }
  }, [])

  return (
    <button
      onClick={safeExit}
      aria-label="Quick exit — leaves this page immediately"
      className="
        fixed top-4 right-4 z-50
        flex items-center gap-2
        bg-[#8B2F2F] text-white
        font-sans text-[13px] font-medium tracking-[0.03em]
        border-none rounded-md
        px-[14px] py-2
        cursor-pointer
        hover:opacity-85 active:opacity-75
        transition-opacity duration-150
        select-none
      "
    >
      <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <line x1="18" y1="6" x2="6" y2="18" />
        <line x1="6" y1="6" x2="18" y2="18" />
      </svg>
      Exit this page
    </button>
  )
}
