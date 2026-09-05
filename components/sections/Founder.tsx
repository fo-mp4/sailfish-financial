export default function Founder() {
  return (
    <section id="founder" className="bg-navy-950 py-28 border-t border-white/5">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 items-start">

          {/* Left — heading */}
          <div>
            <p className="text-teal-400 text-xs font-medium tracking-[0.2em] uppercase mb-4">
              Who you&apos;re working with
            </p>
            <h2
              className="font-serif text-white text-4xl md:text-5xl leading-tight mb-6"
              style={{ fontWeight: 400 }}
            >
              One bookkeeper.<br />
              <em style={{ color: '#14A8C8', fontStyle: 'italic', fontWeight: 300 }}>
                Your name on every file.
              </em>
            </h2>
          </div>

          {/* Right — the honest story */}
          <div className="flex flex-col gap-6">
            <p className="text-white/70 text-lg leading-relaxed">
              I&apos;m Ford Fox, the founder of Sailfish Financial. When you sign on,
              I do your books — not an offshore team, not a rotating roster of
              juniors. You get my direct email, and you get answers the same day.
            </p>
            <p className="text-white/70 text-lg leading-relaxed">
              I built Sailfish&apos;s bookkeeping systems myself — automated imports,
              reconciliation checks, and reporting that most solo bookkeepers do by
              hand. That&apos;s why I can close your books by the 5th, every month,
              at a flat rate: the busywork is automated, so my time goes to the
              judgment calls that actually protect your numbers.
            </p>
            <p className="text-white/70 text-lg leading-relaxed">
              I work with contractors, plumbers, electricians, landscapers, and other
              trade businesses across Georgia and Florida. If you want to know what
              your business actually made last month — not just what your bank balance
              says — that&apos;s exactly what I do.
            </p>
            <p className="text-white/40 text-sm">
              Sugar Hill, GA &nbsp;·&nbsp; Tallahassee, FL &nbsp;·&nbsp; Serving clients remotely across both states
            </p>
          </div>

        </div>
      </div>
    </section>
  )
}
