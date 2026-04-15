import logo from '../assets/logo.js'

const CONTACT = 'info@boxst.co.za'

export default function Footer() {
  return (
    <>
      <footer
        className="bg-dark grid grid-cols-1 md:grid-cols-3 gap-16 border-t border-pink/20"
        style={{ padding: 60 }}
      >
        {/* Brand */}
        <div>
          <img src={logo} alt="BOXST" className="footer-logo h-9 w-auto" />
          <p className="font-sans text-sm text-white/40 mt-3.5 leading-relaxed font-light max-w-[260px]">
            Premium corporate branding & gifting for South African businesses.
            BEE Level 1 · Est. 2021.
          </p>
        </div>

        {/* Services */}
        <div>
          <p className="text-[11px] font-semibold tracking-[2px] uppercase text-pink mb-5 font-sans">Services</p>
          <ul className="list-none p-0 m-0 flex flex-col gap-2.5">
            {['Corporate Wear', 'Staff Gifting', 'Event Branding', 'Promotional Items', 'Custom Packaging'].map((l) => (
              <li key={l}>
                <a href="#services" className="font-sans text-sm text-white/50 no-underline font-light hover:text-white transition-colors duration-200">
                  {l}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <p className="text-[11px] font-semibold tracking-[2px] uppercase text-pink mb-5 font-sans">Get in Touch</p>
          <ul className="list-none p-0 m-0 flex flex-col gap-2.5">
            <li>
              <a href={`mailto:${CONTACT}`} className="font-sans text-sm text-white/50 no-underline font-light hover:text-white transition-colors duration-200">
                {CONTACT}
              </a>
            </li>
            <li><a href="#about" className="font-sans text-sm text-white/50 no-underline font-light hover:text-white transition-colors duration-200">About BOXST</a></li>
            <li><a href="#contact" className="font-sans text-sm text-white/50 no-underline font-light hover:text-white transition-colors duration-200">Request a Quote</a></li>
          </ul>
        </div>
      </footer>

      <div
        className="bg-dark flex justify-between items-center border-t border-white/[0.06]"
        style={{ padding: '20px 60px' }}
      >
        <p className="font-sans text-xs text-white/25 font-light">© 2025 BOXST. All rights reserved.</p>
        <a href={`mailto:${CONTACT}`} className="font-sans text-xs text-white/25 font-light no-underline hover:text-pink transition-colors duration-200">
          {CONTACT}
        </a>
      </div>
    </>
  )
}
