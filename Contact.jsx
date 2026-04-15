const SERVICES = [
  { icon: '👕', name: 'Corporate Wear', desc: 'Uniforms, golf shirts, jackets, and workwear — embroidered or printed with your logo for a professional, unified look your team will be proud to wear.' },
  { icon: '🎁', name: 'Staff & Client Gifting', desc: 'Curated gift packs for onboarding, year-end, and milestones. From premium hampers to branded drinkware — every gift tells your brand story.' },
  { icon: '🎪', name: 'Event Branding', desc: 'Make your events unforgettable. Branded banners, event kits, giveaways and collateral — sourced, branded and delivered on time, every time.' },
  { icon: '✏️', name: 'Stationery & Print', desc: 'Business cards, notebooks, folders, and branded stationery sets that keep your identity consistent from boardroom to desktop.' },
  { icon: '📦', name: 'Custom Packaging', desc: 'Branded boxes, bags and wrapping that elevate the unboxing experience and make a lasting impression on recipients.' },
  { icon: '💼', name: 'Promotional Products', desc: 'From USB drives and power banks to caps and tote bags — high-quality promotional items that keep your brand visible long after the handshake.' },
]

export default function Services() {
  return (
    <section id="services" className="bg-white" style={{ padding: '100px 60px' }}>
      <div className="reveal">
        <p className="text-[11px] font-semibold tracking-[3px] uppercase text-pink mb-4 font-sans">What We Do</p>
        <h2 className="font-serif text-[clamp(32px,4vw,52px)] leading-[1.15] text-dark mb-5 max-w-xl">
          Everything your brand needs, in one place.
        </h2>
        <p className="font-sans text-base leading-relaxed text-mid max-w-xl font-light mb-14">
          We work with businesses across South Africa to create branded items that build culture, reward staff, and represent your company with pride.
        </p>
      </div>

      <div
        className="reveal grid grid-cols-1 md:grid-cols-3 rounded overflow-hidden border-2 border-[#e8e8e8]"
        style={{ gap: 2, background: '#e8e8e8' }}
      >
        {SERVICES.map((s) => (
          <div
            key={s.name}
            className="service-card relative bg-white hover:bg-cream transition-colors duration-300 overflow-hidden"
            style={{ padding: '48px 36px' }}
          >
            <div className="w-13 h-13 bg-pink-light rounded-full flex items-center justify-center text-[22px] mb-6">
              {s.icon}
            </div>
            <h3 className="font-serif text-[22px] font-bold text-dark mb-3.5">{s.name}</h3>
            <p className="font-sans text-[15px] leading-relaxed text-mid font-light">{s.desc}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
