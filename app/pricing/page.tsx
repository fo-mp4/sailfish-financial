import Nav from '@/components/Nav'
import Footer from '@/components/Footer'
import Link from 'next/link'

const PLANS = [
  {
    name: 'Essentials',
    price: '$349',
    description: 'The typical trade business — an owner, a crew of one or two, and books that just need to be right.',
    transactions: '2 accounts · 1 card · up to 150 transactions/mo',
    features: [
      'Every account connected through the bank feed',
      'All accounts reconciled to statement monthly',
      'P&L, balance sheet & cash position after close',
      '1099 vendor tracking all year',
      'Payroll & merchant fees tied out',
      'Year-end file ready for your CPA',
    ],
    cta: 'Get started',
    highlight: false,
  },
  {
    name: 'Standard',
    price: '$599',
    description: 'More accounts, more volume, more moving parts — with the same clean close every month.',
    transactions: 'Up to 5 accounts · 3 cards · up to 400 transactions/mo',
    features: [
      'Everything in Essentials',
      'Higher transaction volume',
      'Multiple crews or revenue streams separated',
      'Month-over-month trend reporting',
      'Priority email support (same-day replies)',
      'One catch-up month included at onboarding',
    ],
    cta: 'Get started',
    highlight: true,
  },
  {
    name: 'Multi-Entity',
    price: 'From $899',
    description: 'More than one entity, or books that a lender, partner, or board is going to read.',
    transactions: '2+ entities · quoted to your structure',
    features: [
      'Everything in Standard',
      'Multi-entity bookkeeping',
      'Consolidated statements across entities',
      'Inter-company transfers reconciled',
      'CPA liaison at year-end',
      'Custom quote — priced to your entity count',
    ],
    cta: 'Get a quote',
    highlight: false,
  },
]

const ADD_ONS = [
  {
    name: 'Software integration',
    price: '$150',
    detail: 'Jobber, ServiceTitan, Housecall Pro, or your POS synced into QuickBooks instead of run alongside it.',
  },
  {
    name: 'Invoicing & AR follow-up',
    price: '$100',
    detail: 'Invoices sent from your books, open balances tracked, and overdue customers followed up on.',
  },
  {
    name: 'Receipt management',
    price: '$75',
    detail: 'Forward receipts as you go and we file them against transactions. Purchases over $2,500 are always documented at no charge.',
  },
  {
    name: 'Monthly review call',
    price: '$75',
    detail: 'A 30-minute walkthrough of your numbers each month, instead of just getting the statements by email.',
  },
  {
    name: 'Quarterly tax estimates',
    price: '$50',
    detail: 'Estimated quarterly figures for planning, so April is not a surprise. Planning only — not tax advice, and not a substitute for your CPA.',
  },
]

export default function PricingPage() {
  return (
    <div style={{ backgroundColor: '#071830', minHeight: '100vh' }}>
      <Nav />

      <main className="pt-32 pb-28">
        <div className="max-w-6xl mx-auto px-6">

          {/* Header */}
          <div className="text-center max-w-2xl mx-auto mb-20">
            <p className="text-teal-400 text-xs font-medium tracking-[0.22em] uppercase mb-5">
              Pricing
            </p>
            <h1
              className="text-white leading-tight mb-6"
              style={{ fontFamily: 'var(--font-cormorant)', fontSize: 'clamp(2.4rem, 5vw, 3.8rem)', fontWeight: 400 }}
            >
              Flat monthly pricing.<br />
              <em style={{ color: '#14A8C8', fontStyle: 'italic', fontWeight: 300 }}>No surprises.</em>
            </h1>
            <p className="text-white/60 text-lg leading-relaxed">
              One rate covers your monthly books. No hourly billing, no contracts, no invoice
              you didn&apos;t see coming. Priced on the size of your business — and if you want
              more detail than the basics, it&apos;s an add-on with a number on it.
            </p>
          </div>

          {/* Plans */}
          <div className="grid md:grid-cols-3 gap-5 mb-14">
            {PLANS.map((plan) => (
              <div
                key={plan.name}
                className="relative flex flex-col rounded-2xl border p-8 transition-all duration-300"
                style={{
                  backgroundColor: plan.highlight ? 'rgba(14,143,172,0.08)' : 'rgba(255,255,255,0.03)',
                  borderColor: plan.highlight ? 'rgba(14,143,172,0.5)' : 'rgba(255,255,255,0.08)',
                }}
              >
                {plan.highlight && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                    <span className="bg-teal-500 text-white text-xs font-medium px-4 py-1 rounded-full tracking-wide">
                      Most popular
                    </span>
                  </div>
                )}

                <div className="mb-6">
                  <p
                    className="text-white text-sm font-medium mb-1"
                    style={{ fontFamily: 'var(--font-cinzel)', letterSpacing: '0.08em' }}
                  >
                    {plan.name}
                  </p>
                  <div className="flex items-end gap-1.5 mb-3">
                    <span
                      className="text-white"
                      style={{ fontFamily: 'var(--font-cormorant)', fontSize: '3rem', fontWeight: 600, lineHeight: 1 }}
                    >
                      {plan.price}
                    </span>
                    <span className="text-white/40 text-sm mb-1">/month</span>
                  </div>
                  <p className="text-white/50 text-sm leading-relaxed mb-2">{plan.description}</p>
                  <p className="text-teal-400 text-xs font-medium">{plan.transactions}</p>
                </div>

                <ul className="flex flex-col gap-3 mb-8 flex-1">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-start gap-3">
                      <svg className="w-4 h-4 text-teal-400 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span className="text-white/65 text-sm leading-relaxed">{f}</span>
                    </li>
                  ))}
                </ul>

                <Link
                  href="/get-started"
                  className={`w-full text-center font-medium py-3 rounded-xl text-sm transition-colors ${
                    plan.highlight
                      ? 'bg-teal-600 hover:bg-teal-500 text-white'
                      : 'border border-white/15 hover:border-white/30 text-white/80 hover:text-white'
                  }`}
                >
                  {plan.cta}
                </Link>
              </div>
            ))}
          </div>

          {/* Add-ons */}
          <div className="mb-14">
            <div className="mb-8 max-w-2xl">
              <p className="text-teal-400 text-xs font-medium tracking-[0.22em] uppercase mb-4">
                Add-ons
              </p>
              <h2
                className="text-white leading-tight mb-4"
                style={{ fontFamily: 'var(--font-cormorant)', fontSize: 'clamp(1.9rem, 3.5vw, 2.6rem)', fontWeight: 400 }}
              >
                Only pay for the detail you actually want.
              </h2>
              <p className="text-white/55 text-base leading-relaxed">
                Most trade businesses need their books clean and organized — nothing more. If you want
                extra detail in there, it costs extra, and you&apos;ll know the number before any work
                starts. Skip all of it and your plan price is your plan price.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              {ADD_ONS.map((addon) => (
                <div
                  key={addon.name}
                  className="rounded-xl border border-white/8 p-6 flex flex-col"
                  style={{ backgroundColor: 'rgba(255,255,255,0.02)' }}
                >
                  <div className="flex items-baseline justify-between gap-4 mb-2">
                    <h3 className="text-white text-sm font-medium">{addon.name}</h3>
                    <span className="text-teal-400 text-sm font-medium whitespace-nowrap">
                      {addon.price}<span className="text-white/30 text-xs">/mo</span>
                    </span>
                  </div>
                  <p className="text-white/50 text-sm leading-relaxed">{addon.detail}</p>
                </div>
              ))}
            </div>
          </div>

          {/* What we don't do */}
          <div
            className="rounded-2xl border border-white/8 p-8 md:p-10 mb-14"
            style={{ backgroundColor: 'rgba(255,255,255,0.02)' }}
          >
            <h3
              className="text-white mb-4"
              style={{ fontFamily: 'var(--font-cormorant)', fontSize: '1.6rem', fontWeight: 500 }}
            >
              What we don&apos;t do
            </h3>
            <p className="text-white/55 text-sm leading-relaxed mb-5 max-w-2xl">
              We&apos;re bookkeepers, not accountants, and we&apos;re not trying to be. We don&apos;t
              file your tax return, we don&apos;t give tax advice, and we don&apos;t replace your CPA.
              What we do is hand your accountant books that are already clean, so they spend their time
              on your taxes instead of billing you to fix a year of transactions.
            </p>
            <ul className="grid sm:grid-cols-2 gap-x-8 gap-y-2">
              {[
                'No tax returns filed',
                'No tax, legal, or investment advice',
                'No payroll processing (we reconcile it)',
                'Already have a CPA? Good — keep them.',
              ].map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span className="text-white/25 mt-1.5 text-xs">—</span>
                  <span className="text-white/45 text-sm leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Not sure callout */}
          <div
            className="rounded-2xl border border-white/8 p-8 md:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6"
            style={{ backgroundColor: 'rgba(255,255,255,0.02)' }}
          >
            <div>
              <h3
                className="text-white mb-2"
                style={{ fontFamily: 'var(--font-cormorant)', fontSize: '1.5rem', fontWeight: 500 }}
              >
                Not sure which plan fits?
              </h3>
              <p className="text-white/50 text-sm leading-relaxed max-w-md">
                Send us a message and we&apos;ll follow up within one business day. No sales pressure — just an honest conversation about your books.
              </p>
            </div>
            <Link
              href="/get-started"
              className="inline-flex items-center gap-2 bg-gold-500 hover:bg-gold-600 text-white font-medium px-6 py-3 rounded-xl text-sm transition-colors whitespace-nowrap"
            >
              Get in touch
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
          </div>

          {/* Trust indicators */}
          <div className="mt-12 flex flex-wrap justify-center gap-x-10 gap-y-3 text-white/35 text-sm">
            <span>No contracts — cancel anytime</span>
            <span className="text-white/15">·</span>
            <span>Serving Georgia &amp; Florida</span>
            <span className="text-white/15">·</span>
            <span>QuickBooks access required before start</span>
            <span className="text-white/15">·</span>
            <span>Books closed by the 5th every month</span>
          </div>

          {/* Catch-up note */}
          <p className="mt-6 text-center text-white/25 text-xs leading-relaxed max-w-lg mx-auto">
            New clients: a one-time onboarding fee equal to one month&apos;s rate covers your QuickBooks
            setup, chart of accounts, and opening balances — quoted up front, no surprises.
            If catch-up work is needed, each prior month fixed is billed at your plan&apos;s monthly rate,
            and you&apos;ll know exactly how many months need attention before any work begins.
          </p>

        </div>
      </main>

      <Footer />
    </div>
  )
}
