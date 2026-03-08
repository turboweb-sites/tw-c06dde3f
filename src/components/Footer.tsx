import { Instagram, Facebook, Youtube, ArrowUp } from 'lucide-react'

const LOGO_URL = 'https://pub-166557a34b174b9a90d5376150b1d05a.r2.dev/assets/c06dde3f-b841-4ea6-b99b-7e3d31d9945d/3c832774-8c95-4505-9629-eee4adb7b9e4/Gemini_Generated_Image_7v1je47v1je47v1j_removebg_preview_1772506388451_td1jh4.webp'

export default function Footer() {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' })

  return (
    <footer className="bg-dark-900 border-t border-dark-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-4 gap-10">
          <div className="md:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <img
                src={LOGO_URL}
                alt="KG Mobile Polishing"
                className="h-14 w-14 object-contain rounded-full"
              />
              <div>
                <span className="text-lg font-display font-bold text-white tracking-wide leading-tight block">KG Mobile</span>
                <span className="text-sm font-display font-light text-brand-400 leading-tight block">Polishing & Coatings</span>
              </div>
            </div>
            <p className="text-dark-400 max-w-sm leading-relaxed text-sm mb-6">
              California's premier mobile auto detailing service. We specialize in paint correction, ceramic coating, and full vehicle restoration — we come to you.
            </p>
            <div className="flex gap-3">
              <a href="#" className="w-10 h-10 bg-dark-800 hover:bg-brand-500 rounded-lg flex items-center justify-center transition-all duration-300 group">
                <Instagram className="w-5 h-5 text-dark-400 group-hover:text-dark-950" />
              </a>
              <a href="#" className="w-10 h-10 bg-dark-800 hover:bg-brand-500 rounded-lg flex items-center justify-center transition-all duration-300 group">
                <Facebook className="w-5 h-5 text-dark-400 group-hover:text-dark-950" />
              </a>
              <a href="#" className="w-10 h-10 bg-dark-800 hover:bg-brand-500 rounded-lg flex items-center justify-center transition-all duration-300 group">
                <Youtube className="w-5 h-5 text-dark-400 group-hover:text-dark-950" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4 uppercase tracking-wider text-sm">Quick Links</h4>
            <ul className="space-y-3">
              {['About', 'Services', 'Gallery', 'Pricing', 'Reviews', 'Contact'].map(link => (
                <li key={link}>
                  <a href={`#${link.toLowerCase()}`} className="text-dark-400 hover:text-brand-400 transition-colors text-sm">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4 uppercase tracking-wider text-sm">Services</h4>
            <ul className="space-y-3">
              {['Exterior Detail', 'Interior Clean', 'Ceramic Coating', 'Paint Correction', 'PPF Installation', 'Full Restoration'].map(service => (
                <li key={service}>
                  <a href="#services" className="text-dark-400 hover:text-brand-400 transition-colors text-sm">
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-dark-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-dark-500 text-sm">
            © 2024 KG Mobile Polishing & Ceramic Coatings. All rights reserved.
          </p>
          <button onClick={scrollToTop} className="w-10 h-10 bg-dark-800 hover:bg-brand-500 rounded-full flex items-center justify-center transition-all duration-300 group">
            <ArrowUp className="w-5 h-5 text-dark-400 group-hover:text-dark-950" />
          </button>
        </div>
      </div>
    </footer>
  )
}
