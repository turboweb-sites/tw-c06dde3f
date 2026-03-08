import { Droplets, Shield, Paintbrush, SprayCan, Car, Gem } from 'lucide-react'

const services = [
  {
    icon: Droplets,
    title: 'Exterior Wash & Detail',
    description: 'Hand wash, clay bar treatment, polish, and premium wax application for a mirror-like finish that lasts.',
    image: 'https://images.unsplash.com/photo-1601362840469-51e4d8d58785?w=600&h=400&fit=crop',
  },
  {
    icon: SprayCan,
    title: 'Interior Deep Clean',
    description: 'Full vacuuming, steam cleaning, leather conditioning, and odor elimination. Your cabin will feel brand new.',
    image: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=600&h=400&fit=crop',
  },
  {
    icon: Shield,
    title: 'Ceramic Coating',
    description: 'Professional-grade 9H ceramic coating for long-lasting paint protection, hydrophobic properties, and UV resistance.',
    image: 'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=600&h=400&fit=crop',
  },
  {
    icon: Paintbrush,
    title: 'Paint Correction',
    description: 'Multi-stage machine polishing to remove swirl marks, scratches, and oxidation — restoring original paint depth.',
    image: 'https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=600&h=400&fit=crop',
  },
  {
    icon: Gem,
    title: 'Paint Protection Film',
    description: 'Self-healing PPF installation to protect your paint from rock chips, road debris, and environmental damage.',
    image: 'https://images.unsplash.com/photo-1580273916550-e323be2ae537?w=600&h=400&fit=crop',
  },
  {
    icon: Car,
    title: 'Full Vehicle Restoration',
    description: 'Complete transformation package: engine bay cleaning, headlight restoration, trim reconditioning, and more.',
    image: 'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=600&h=400&fit=crop',
  },
]

export default function Services() {
  return (
    <section id="services" className="py-24 lg:py-32 bg-dark-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-2 mb-4">
            <div className="h-px w-12 bg-brand-500" />
            <span className="text-brand-400 uppercase tracking-[0.3em] text-sm font-medium">What We Offer</span>
            <div className="h-px w-12 bg-brand-500" />
          </div>
          <h2 className="text-4xl lg:text-5xl font-display font-bold text-white mb-4">
            Our <span className="text-gold-gradient">Services</span>
          </h2>
          <p className="text-dark-300 text-lg max-w-2xl mx-auto">
            From a simple wash to a full vehicle transformation, we offer a complete range of premium detailing services.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service) => (
            <div key={service.title} className="group bg-dark-950 border border-dark-800 rounded-2xl overflow-hidden hover:border-brand-500/40 transition-all duration-500 hover:-translate-y-1">
              <div className="relative h-48 overflow-hidden">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-dark-950 via-dark-950/30 to-transparent" />
                <div className="absolute bottom-4 left-4 w-12 h-12 gold-gradient rounded-xl flex items-center justify-center">
                  <service.icon className="w-6 h-6 text-dark-950" />
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-display font-bold text-white mb-3 group-hover:text-brand-400 transition-colors">
                  {service.title}
                </h3>
                <p className="text-dark-400 leading-relaxed text-sm">
                  {service.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
