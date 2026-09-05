'use client'

import { useState } from 'react'
import Nav from '@/components/Nav'
import Footer from '@/components/Footer'
import Link from 'next/link'

const FAQS = [
  {
    category: 'Getting started',
    items: [
      {
        q: 'How does onboarding work?',
        a: "You fill out a short intake form, add us as an accountant user in your QuickBooks Online, and share read-only access to your bank accounts. We need that access confirmed before your subscription starts so we can make sure we have everything required to do the work. No installs, no setup on your end beyond that — most clients are fully onboarded within a week.",
      },
      {
        q: 'What software do you use?',
        a: "We work in QuickBooks Online. You'll need an active QuickBooks subscription and will add us as an accountant user before we begin — this is required prior to your subscription starting. If you're on a different platform, we can discuss migration — it's usually straightforward.",
      },
      {
        q: 'Do I need to do anything each month?',
        a: "Very little. Occasionally we may ask a quick question about an unusual transaction. Beyond that, your job is to run your business — we handle the books.",
      },
      {
        q: 'Do you integrate with Jobber, ServiceTitan, or my POS?',
        a: "We can, but we usually don't need to — and that's on purpose. If you're already managing jobs, customers, and invoices in that software, duplicating all of it inside QuickBooks doesn't tell you anything new. You run your software, we run your books, and the totals tie out. If you do want a true sync, it's a $150/mo add-on and we'll set it up properly.",
      },
    ],
  },
  {
    category: 'Pricing',
    items: [
      {
        q: 'Are there any hidden fees?',
        a: "No. Your monthly rate is your monthly rate. There's no extra charge for rush reports, email questions, or a busy month. Add-ons are the only thing that changes your price — and those are chosen by you, quoted up front, and never applied without your say-so. You'd hear about it in advance, never on an invoice.",
      },
      {
        q: 'What if I have months of catch-up work?',
        a: "If your books need catch-up work, we bill your monthly plan rate for each prior month we fix — so the cost is predictable and tied directly to the work done. We'll tell you exactly how many months need attention before we start. Once we're current, you move to normal monthly billing. No obligation to continue after the cleanup if you'd prefer to take it from there.",
      },
      {
        q: 'Do I have to do this monthly?',
        a: "No. If you don't need a report every month and mainly want books that are clean at tax time, we can run them quarterly at 75% of your plan's monthly rate, billed once a quarter. You get the same reconciliation, the same tie-outs, and the same year-end file for your CPA — just closed four times a year instead of twelve. The tradeoff is that you're looking at your numbers a quarter behind, so if you make decisions off your P&L, monthly is worth the difference.",
      },
      {
        q: 'Why is the price a range?',
        a: "Because two businesses on the same plan aren't always the same amount of work. Five accounts and a card with heavy volume takes longer than two accounts and light volume. Rather than quote everyone the top of the range or lose money at the bottom of it, we look at your actual accounts before quoting. You get one number, in writing, before you commit — and it doesn't change unless your business does.",
      },
      {
        q: 'Can I cancel anytime?',
        a: "Yes. No contracts, no cancellation fees. Give us notice before your next billing cycle and that's it. We'll send you a clean export of everything we've done so you're never left without your records.",
      },
    ],
  },
  {
    category: 'What\'s included',
    items: [
      {
        q: 'When will my books be ready each month?',
        a: "Your prior month is closed and reconciled by the 5th. You'll receive an email with your P&L summary, cash flow statement, and a link to your dashboard. If the 5th falls on a weekend or holiday, we deliver the next business day.",
      },
      {
        q: 'Do you handle payroll?',
        a: "We don't process payroll directly, but we coordinate with your payroll provider and make sure payroll entries are recorded correctly in your books — including splitting owner pay from employee pay and breaking out payroll taxes. If you need a payroll recommendation, we're happy to point you in the right direction.",
      },
      {
        q: 'How much detail actually goes into my books?',
        a: "As much as you need and not a bit more. The first question we ask is what you're using the books for. If it's to stay organized and hand your CPA something clean at year-end, the bank and card detail is enough — and that's most trade businesses. If you need job-level costs, class tracking, or reporting a lender or partner will read, tell us up front — that's real extra work and we'd scope and quote it separately rather than quietly absorb it. We'd rather charge you honestly for detail you asked for than pad your bill with detail you'll never look at.",
      },
      {
        q: 'Do I need to send you receipts?',
        a: "For everyday spending, no. The bank and card detail already tells us what was bought and from whom, so making you photograph every gas station receipt is busywork. Purchases over $2,500 are the exception — equipment, vehicles, property, anything with a purchase agreement or settlement statement — and we'll ask for those documents and attach them. If you want us managing receipts on an ongoing basis, that's a $75/mo add-on.",
      },
      {
        q: 'Do you file my taxes?',
        a: "No. We're bookkeepers, not a CPA firm — we don't file returns and we don't give tax advice. What we do is make sure your CPA gets books that are already clean and reconciled, so their time goes to your return instead of fixing a year of transactions. If you don't have a CPA yet, we can point you toward one. If you already have one you like, keep them — we work alongside accountants, not instead of them.",
      },
      {
        q: 'Will my books be ready for tax season?',
        a: "That's built into how we work. Your books are structured for your entity from day one — LLC, partnership, or S-corp — and reconciled every month. At year-end, your CPA gets a clean, organized file they can work from immediately — no cleanup, no questions, no stress.",
      },
    ],
  },
  {
    category: 'Security & trust',
    items: [
      {
        q: 'How do you access my accounts?',
        a: "We use read-only bank connections through QuickBooks Online's secure data feed. We can see transactions, but we cannot initiate transfers or move money. Your login credentials are never stored by us.",
      },
      {
        q: 'Who actually works on my books?',
        a: "Ford Fox — the owner of Sailfish Financial — handles your account directly. You won't be passed to an offshore team or a rotating roster of staff. You have one person, and that person's name is on the door.",
      },
      {
        q: 'What if I have a question between monthly reports?',
        a: "Email anytime — same-day replies during business hours. We're not a ticket system. You get a direct email thread with the person actually working on your books, not a support queue.",
      },
    ],
  },
]

function FAQItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false)
  return (
    <div
      className="border-b border-white/8 last:border-0 cursor-pointer"
      onClick={() => setOpen(!open)}
    >
      <div className="flex items-start justify-between gap-4 py-5">
        <p className="text-white text-sm leading-relaxed font-medium flex-1">{q}</p>
        <svg
          className={`w-4 h-4 text-teal-400 flex-shrink-0 mt-0.5 transition-transform duration-200 ${open ? 'rotate-45' : ''}`}
          fill="none" stroke="currentColor" viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
        </svg>
      </div>
      {open && (
        <p className="text-white/55 text-sm leading-relaxed pb-5 pr-8">{a}</p>
      )}
    </div>
  )
}

export default function FAQPage() {
  return (
    <div style={{ backgroundColor: '#071830', minHeight: '100vh' }}>
      <Nav />

      <main className="pt-32 pb-28">
        <div className="max-w-4xl mx-auto px-6">

          {/* Header */}
          <div className="mb-16 max-w-xl">
            <p className="text-teal-400 text-xs font-medium tracking-[0.22em] uppercase mb-5">
              FAQ
            </p>
            <h1
              className="text-white leading-tight mb-5"
              style={{ fontFamily: 'var(--font-cormorant)', fontSize: 'clamp(2.4rem, 5vw, 3.8rem)', fontWeight: 400 }}
            >
              Common questions,<br />
              <em style={{ color: '#14A8C8', fontStyle: 'italic', fontWeight: 300 }}>honest answers.</em>
            </h1>
            <p className="text-white/55 text-lg leading-relaxed">
              Still have something we didn&apos;t cover?{' '}
              <Link href="/contact" className="text-teal-400 hover:text-teal-300 transition-colors underline underline-offset-4">
                Ask us directly.
              </Link>
            </p>
          </div>

          {/* FAQ sections */}
          <div className="flex flex-col gap-12">
            {FAQS.map((section) => (
              <div key={section.category}>
                <p
                  className="text-white/30 text-xs font-medium tracking-[0.2em] uppercase mb-2"
                  style={{ fontFamily: 'var(--font-cinzel)' }}
                >
                  {section.category}
                </p>
                <div
                  className="rounded-2xl border border-white/8 px-6"
                  style={{ backgroundColor: 'rgba(255,255,255,0.02)' }}
                >
                  {section.items.map((item) => (
                    <FAQItem key={item.q} q={item.q} a={item.a} />
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* CTA */}
          <div className="mt-16 text-center">
            <p className="text-white/40 text-sm mb-6">Ready to hand off your books?</p>
            <Link
              href="/get-started"
              className="inline-flex items-center gap-2 bg-gold-500 hover:bg-gold-600 text-white font-medium px-8 py-3.5 rounded-xl text-sm transition-colors"
            >
              Get started
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
          </div>

        </div>
      </main>

      <Footer />
    </div>
  )
}
