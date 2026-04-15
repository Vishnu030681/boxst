const STATS = [
  { n: '4+', l: 'Years delivering branded excellence' },
  { n: '1',  l: 'BEE Level — highest rating achievable' },
  { n: '6',  l: 'Branding categories we operate in' },
  { n: '∞',  l: 'Ways to make your brand memorable' },
]

export default function About() {
  return (
    <section
      id="about"
      className="relative bg-dark grid grid-cols-1 md:grid-cols-2 gap-20 items-center overflow-hidden"
      style={{ padding: '100px 60px' }}
    >
      {/* Decorative quote mark */}
      <div
        className="absolute top-[-60px] right-[60px] font-serif text-pink/5 pointer-events-none select-none"
        style={{ fontSize: 400, lineHeight: 1 }}
      >
        "
      </div>

      {/* Story */}
      <div className="reveal">
        <p className="text-[11px] font-semibold tracking-[3px] uppercase text-pink mb-4 font-sans">Our Story</p>
        <h2 className="font-serif text-[clamp(32px,3.5vw,48px)] leading-[1.2] text-white mb-6">
          Built in South Africa,<br />for South African business.
        </h2>
        <p className="font-sans text-base leading-[1.8] text-white/60 font-light mb-5">
          BOXST was founded in 2021 with a simple belief: every business, regardless of size, deserves access to world-class branded merchandise that tells their story with pride.
        </p>
        <p className="font-sans text-base leading-[1.8] text-white/60 font-light mb-5">
          We partner with SMEs, corporates and growing teams to create items that build culture from the inside out — staff who feel seen, clients who feel valued, events that leave a mark.
        </p>

        <div className="inline-flex items-center gap-3 bg-pink/15 border border-pink/30 rounded-sm px-5 py-3.5 mt-5">
          <div className="w-9 h-9 bg-pink rounded-full flex items-center justify-center text-base flex-shrink-0">🇿🇦</div>
          <div>
            <strong className="block text-[13px] font-semibold text-white tracking-wide font-sans">BEE Level 1 Certified</strong>
            <span className="text-xs text-white/50 font-sans">Proud South African business · Est. 2021</span>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div
        className="reveal grid grid-cols-2 rounded overflow-hidden"
        style={{ gap: 2, background: 'rgba(255,255,255,0.05)' }}
      >
        {STATS.map((s) => (
          <div
            key={s.n}
            className="bg-white/[0.04] hover:bg-pink/10 transition-colors duration-300 p-10"
          >
            <div className="font-serif text-[52px] font-black text-pink leading-none mb-2.5">{s.n}</div>
            <div className="font-sans text-[13px] text-white/50 tracking-wide leading-snug">{s.l}</div>
          </div>
        ))}
      </div>
    </section>
  )
}
