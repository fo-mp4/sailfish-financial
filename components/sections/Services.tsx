const services = [
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
          d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
      </svg>
    ),
    title: 'Every Account Connected',
    description:
      'Checking, savings, every credit card, that line of credit you forgot about — all pulled in through the bank feed. Nothing hand-typed, nothing missed.',
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
          d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    title: 'Reconciled to the Statement',
    description:
      "Every bank and credit card account tied to its statement each month. Loans, notes, and cards on the balance sheet tie to something real — not a number somebody guessed at.",
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
          d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
      </svg>
    ),
    title: 'Monthly Financial Statements',
    description:
      'A clean P&L, balance sheet, and cash position in your inbox after every close — so you can see what the month actually did instead of reading your bank balance and hoping.',
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
          d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
      </svg>
    ),
    title: '1099s & Vendor Tracking',
    description:
      "Every subcontractor payment tagged to a vendor all year long, so January is a report you pull — not three weeks of digging through bank history trying to remember who got paid what.",
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
          d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
      </svg>
    ),
    title: 'Payroll & Fees Tied Out',
    description:
      'Payroll reconciled to your provider with owner pay split from employee pay, and card processing fees pulled out of your lump deposits so your real revenue is the number on the page.',
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
          d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582 4-8 4m0 5c0 2.21 3.582 4 8 4s8-1.79 8-4" />
      </svg>
    ),
    title: 'QuickBooks Setup & Cleanup',
    description:
      "A chart of accounts built around how a trade business actually makes money — not a generic template. Starting fresh or untangling months you fell behind on, done right the first time.",
  },
]

export default function Services() {
  return (
    <section id="services" style={{ backgroundColor: '#071830', position: 'relative', zIndex: 20 }} className="pt-20 md:pt-32 md:-mt-[120px] pb-20 md:pb-28 overflow-hidden">

      {/* Background glow */}
      <div style={{ position: 'absolute', top: '10%', left: '50%', transform: 'translateX(-50%)', width: '80vw', height: '60vh', background: 'radial-gradient(ellipse, rgba(14,143,172,0.08) 0%, transparent 70%)', pointerEvents: 'none' }} />

      <div className="max-w-6xl mx-auto px-6 relative">

        <div className="mb-16 max-w-2xl">
          <p className="text-teal-400 text-xs font-medium tracking-[0.2em] uppercase mb-4">In every plan</p>
          <h2 className="font-serif text-white text-4xl md:text-5xl leading-tight mb-5" style={{ fontWeight: 400 }}>
            Everything you need.<br />
            <em style={{ color: '#14A8C8', fontStyle: 'italic', fontWeight: 300 }}>Nothing you don&apos;t.</em>
          </h2>
          <p className="text-white/65 text-lg leading-relaxed">
            One flat monthly rate covers all of this, at every plan level. No hourly billing, no
            surprise invoices. If you need more detail than this in your books, it&apos;s an add-on
            with a price on it — quoted before any work starts, never billed after the fact.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {services.map((s) => (
            <div
              key={s.title}
              className="group p-8 rounded-xl border border-white/8 hover:border-teal-500/40 transition-all duration-300"
              style={{ backgroundColor: 'rgba(255,255,255,0.03)', backdropFilter: 'blur(4px)' }}
            >
              <div className="w-10 h-10 rounded-lg flex items-center justify-center mb-5 text-teal-400 group-hover:text-teal-300 transition-colors" style={{ backgroundColor: 'rgba(14,143,172,0.12)' }}>
                {s.icon}
              </div>
              <h3 className="font-display font-semibold text-white text-base mb-3">{s.title}</h3>
              <p className="text-white/60 text-sm leading-relaxed">{s.description}</p>
            </div>
          ))}
        </div>

        <div className="mt-10 text-center">
          <p className="text-white/40 text-sm">
            Not sure what you need?{' '}
            <a href="/contact" className="text-teal-400 hover:text-teal-300 transition-colors underline underline-offset-4">
              Send me a message
            </a>{' '}
            and I&apos;ll point you in the right direction.
          </p>
        </div>

      </div>
    </section>
  )
}
