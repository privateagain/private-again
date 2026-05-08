import { useState, useEffect } from 'react'
import { sections, totalItems } from './data/checklist'
import SectionCard from './components/SectionCard'
import ProgressBar from './components/ProgressBar'
import ExitButton from './components/ExitButton'

export default function App() {
  const [checkedItems, setCheckedItems] = useState(() => new Set())
  const [fiveMin, setFiveMin] = useState(false)
  const [aboutOpen, setAboutOpen] = useState(false)


  function toggleItem(id) {
    setCheckedItems(prev => {
      const next = new Set(prev)
      next.has(id) ? next.delete(id) : next.add(id)
      return next
    })
  }

  const completed = checkedItems.size

  return (
    <div className="min-h-screen bg-cream font-sans">
      <a href="#checklist" className="
        absolute -top-10 left-0 bg-sage text-white
        px-4 py-2 text-sm rounded-br-md z-50
        focus:top-0 transition-all
      ">
        Skip to checklist
      </a>

      <ExitButton />

      <main className="max-w-[640px] mx-auto px-5">

        {/* Hero */}
        <section className="pt-16 pb-12 border-b border-border" id="top">
          <p className="font-mono text-[11px] tracking-[0.12em] text-muted2 uppercase mb-5">
            Digital Hygiene · A Private Digital Safety Checklist
          </p>

          <h1 className="text-[clamp(22px,5vw,30px)] font-light leading-[1.35] text-stone mb-4 max-w-[480px]">
            Check your <strong className="font-medium">digital safety</strong> after leaving a controlling or unsafe relationship.
          </h1>

          <p className="text-[15px] text-muted mb-7 max-w-[400px]">
            A step-by-step checklist. Private. Nothing stored. No account needed.
          </p>

          {/* Trust pills */}
          <div className="flex flex-wrap gap-2 mb-8">
            {[
              'Runs in your browser',
              'No login',
              'No tracking',
              'Works in incognito mode',
            ].map(label => (
              <span
                key={label}
                className="font-mono text-[12px] text-muted bg-surface2 border border-border rounded-full px-3 py-1"
              >
                {label}
              </span>
            ))}
          </div>

          {/* CTA */}
          <div className="flex flex-wrap gap-3 items-center mb-6">
            <a
              href="#checklist"
              className="font-sans text-[14px] font-medium bg-sage text-white rounded-md px-6 py-3 no-underline hover:opacity-88 transition-opacity"
            >
              Start safety check
            </a>
          </div>

          {/* How this works — collapsible card */}
          <div className="border border-border rounded-[10px] overflow-hidden max-w-[540px]">
            <button
              onClick={() => setAboutOpen(v => !v)}
              className="w-full flex items-center gap-2.5 px-5 py-4 text-left hover:bg-surface2 transition-colors"
              aria-expanded={aboutOpen}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className="text-muted flex-shrink-0" aria-hidden="true">
                <circle cx="12" cy="12" r="10" />
                <line x1="12" y1="8" x2="12" y2="12" />
                <line x1="12" y1="16" x2="12.01" y2="16" />
              </svg>
              <span className="flex-1 text-[15px] font-medium text-stone">How this works</span>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={`text-muted2 transition-transform duration-200 ${aboutOpen ? 'rotate-180' : ''}`} aria-hidden="true">
                <polyline points="6 9 12 15 18 9" />
              </svg>
            </button>

            {aboutOpen && (
              <div className="border-t border-border px-5 pt-5 pb-5 space-y-4">

                {/* Item 1: checklist/privacy */}
                <div className="flex gap-3">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className="text-muted flex-shrink-0 mt-0.5" aria-hidden="true">
                    <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                    <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                  </svg>
                  <p className="text-[14px] text-muted leading-[1.65]">
                    This is a checklist, not a form. <strong className="text-stone font-medium">Nothing you tap or check is sent anywhere</strong> — everything exists only in your browser and disappears when you close the tab.
                  </p>
                </div>

                {/* Item 2: incognito — highlighted */}
                <div className="flex gap-3 bg-sage-light border border-sage-border rounded-lg px-4 py-3">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className="text-sage flex-shrink-0 mt-0.5" aria-hidden="true">
                    <rect x="2" y="3" width="20" height="14" rx="2" ry="2" />
                    <line x1="2" y1="20" x2="22" y2="20" />
                  </svg>
                  <p className="text-[14px] text-sage-text leading-[1.65]">
                    <strong className="font-medium">For extra privacy,</strong> open this page in a private or incognito window — it won't appear in your browser history at all. On iPhone, tap the tabs icon and select Private. On Android or desktop, open a new incognito tab first.
                  </p>
                </div>

                {/* Item 3: exit */}
                <div className="flex gap-3">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className="text-muted flex-shrink-0 mt-0.5" aria-hidden="true">
                    <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
                    <polyline points="16 17 21 12 16 7" />
                    <line x1="21" y1="12" x2="9" y2="12" />
                  </svg>
                  <p className="text-[14px] text-muted leading-[1.65]">
                    If you need to leave quickly, you can close this tab at any time using the tab's close button. You can also tap <strong className="text-stone font-medium">Exit this page</strong> in the upper-right corner to quickly redirect to Google.com. Work at your own pace — you can stop and return later whenever you're ready.
                  </p>
                </div>

                <hr className="border-border" />

                {/* Legal note */}
                <p className="text-[12px] text-muted2 leading-[1.6]">
                  This guide does not provide legal advice. For questions about custody or legal protection, contact a local domestic violence organization — many offer free consultations.
                </p>

                <hr className="border-border" />

                {/* Device warning — red */}
                <div className="flex gap-3 bg-[#F5EDED] border border-[#C9A0A0] rounded-lg px-4 py-3">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className="text-[#8B2F2F] flex-shrink-0 mt-0.5" aria-hidden="true">
                    <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
                    <line x1="12" y1="9" x2="12" y2="13" />
                    <line x1="12" y1="17" x2="12.01" y2="17" />
                  </svg>
                  <p className="text-[14px] text-[#8B2F2F] leading-[1.65]">
                    If your partner monitors your device, any safety research may increase risk. Use a library computer, a trusted friend's device, or open this page in a private/incognito window.
                  </p>
                </div>

              </div>
            )}
          </div>
        </section>

        {/* Progress */}
        <section className="pt-7 pb-5 border-b border-border">
          <ProgressBar completed={completed} total={totalItems} />
        </section>

        {/* Checklist */}
        <section className="pt-6 pb-20" id="checklist" aria-label="Safety checklist">

          {/* 5-minute mode */}
          <button
            onClick={() => setFiveMin(v => !v)}
            className="font-sans text-[13px] text-sage-text bg-sage-light border border-sage-border rounded-md px-4 py-2 mb-6 hover:bg-[#d8eae0] transition-colors"
          >
            ⏱ I only have 5 minutes
          </button>

          {fiveMin && (
            <div className="text-[13px] text-sage-text bg-sage-light border border-sage-border rounded-md px-4 py-4 mb-5 leading-[1.55]">
              <strong className="font-medium block mb-2">Quick privacy check</strong>
              <p className="mb-3">If you only have a few minutes, focus on the biggest digital privacy risks first:</p>
              <ul className="space-y-1.5 list-none">
                {[
                  'Change your primary email\'s password',
                  'Remove shared access to Find My or family-sharing apps',
                  'Open sensitive searches in a private/incognito tab',
                  'Sign out of one unfamiliar or shared device if safely possible',
                ].map(item => (
                  <li key={item} className="flex items-start gap-2">
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="flex-shrink-0 mt-1" aria-hidden="true">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {sections.map((section, index) => (
            <SectionCard
              key={section.id}
              section={section}
              checkedItems={checkedItems}
              onToggle={toggleItem}
              initiallyOpen={index === 0}
            />
          ))}

          {completed === totalItems && (
            <div className="mt-6 bg-sage-light border border-sage-border rounded-[10px] px-6 py-5 text-center">
              <p className="text-sage font-medium text-[15px]">You've reviewed everything on this list.</p>
              <p className="text-muted text-[13px] mt-1">
                You don't have to do it all at once. Come back whenever you're ready.
              </p>
            </div>
          )}
        </section>

      </main>

      <footer className="border-t border-border py-6">
        <div className="max-w-[640px] mx-auto px-5 flex justify-between items-center flex-wrap gap-3">
          <span className="font-mono text-[12px] text-muted2">
            Digital Hygiene · Nothing stored · No account required
          </span>
          <a
            href="tel:18007997233"
            className="text-[12px] text-muted2 underline underline-offset-2 hover:text-muted"
          >
            National DV Hotline: 1-800-799-7233
          </a>
        </div>
      </footer>
    </div>
  )
}
