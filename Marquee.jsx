const CONTACT = 'info@boxst.co.za'

const PRODUCTS = [
  { icon: '👕', name: 'Branded Apparel',   sub: 'T-shirts, golf shirts, hoodies & jackets' },
  { icon: '☕', name: 'Drinkware',          sub: 'Mugs, tumblers, water bottles & flasks' },
  { icon: '🎒', name: 'Bags & Totes',       sub: 'Conference bags, backpacks & carry-alls' },
  { icon: '📓', name: 'Notebooks & Pens',   sub: 'Premium stationery sets, custom covers' },
  { icon: '🧢', name: 'Headwear',           sub: 'Caps, beanies & branded hats' },
  { icon: '🔋', name: 'Tech Accessories',   sub: 'Power banks, USB drives & cables' },
  { icon: '🧴', name: 'Wellness Packs',     sub: 'Branded self-care & wellness kits' },
  { icon: '📦', name: 'Gift Boxes',         sub: 'Curated sets with custom packaging' },
]

export default function Products() {
  return (
    <section id="products" className="bg-cream" style={{ padding: '100px 60px' }}>
      <div className="reveal flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-4">
        <div>
          <p className="text-[11px] font-semibold tracking-[3px] uppercase text-pink mb-4 font-sans">Product Range</p>
          <h2 className="font-serif text-[clamp(32px,4vw,52px)] leading-[1.15] text-dark m-0">
            Popular branded items
          </h2>
        </div>
        <a
          href={`mailto:${CONTACT}`}
          className="text-sm font-medium text-dark no-underline hover:text-pink transition-colors duration-200 font-sans after:content-['→'] after:ml-2 whitespace-nowrap"
        >
          Request full catalogue
        </a>
      </div>

      <div className="reveal grid grid-cols-2 md:grid-cols-4 gap-4">
        {PRODUCTS.map((p) => (
          <div
            key={p.name}
            className="bg-white rounded overflow-hidden hover:-translate-y-1.5 hover:shadow-2xl transition-all duration-300"
          >
            <div className="h-48 bg-pink-light flex items-center justify-center text-6xl">
              {p.icon}
            </div>
            <div style={{ padding: '20px 22px 24px' }}>
              <h4 className="font-serif text-[17px] font-bold text-dark mb-1.5">{p.name}</h4>
              <p className="font-sans text-[13px] text-mid font-light">{p.sub}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
