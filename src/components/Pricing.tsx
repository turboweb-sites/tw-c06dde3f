import { Check, Sparkles } from 'lucide-react'

const packages = [
  {
    name: 'Essential',
    price: '149',
    description: 'Perfect for regular maintenance',
    features: [
      'Exterior hand wash & dry',
      'Interior vacuum & wipe-down',
      'Tire & rim cleaning',
      'Window cleaning inside & out',
      'Air freshener application',
      'Dashboard conditioning',
    ],
    popular: false,
  },
  {
    name: 'Premium',
    price: '349',
    description: 'Our most popular package',
    features: [
      'Everything in Essential',
      'Clay bar paint decontamination',
      'One-step paint correction',
      'Carnauba wax protection',
      'Leather cleaning & conditioning',
      'Engine bay detailing',
      'Headlight restoration',
      'Trim reconditioning',
    ],
    popular: true,
  },
  {
    name: 'Ultimate',
    price: '699',
    description: 'The complete transformation',
    features: [
      'Everything in Premium',
      'Multi-stage paint correction',
      '2-year ceramic coating',
      'Interior steam sanitization',
      'Odor elimination treatment',
      'Paint sealant application',
      'Wheel ceramic coating',
      'Glass ceramic treatment',
      'Door jamb detailing',
      '6-month warranty included',
    ],
    popular: false,
  },
]

export default function Pricing() {
  return (
    <section id="pricing" className="py-24 lg:py-32 bg-dark-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-2 mb-4">
            <div className="h-px w-12 bg-brand-500" />
            <span className="text-brand-400 uppercase tracking-[0.3em] text-sm font-medium">Investment</span>
            <div className="h-px w-12 bg-brand-500" />
          </div>
          <h2 className="text-4xl lg:text-5xl font-display font-bold text-white mb-4">
            Detailing <span className="text-gold-gradient">Packages</span>
          </h2>
          <p className="text-dark-300 text-lg max-w-2xl mx-auto">
            Transparent pricing with no hidden fees. Every package includes a complimentary inspection.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
          {packages.map((pkg) => (
            <div
              key={pkg.name}
              className={`relative rounded-2xl p-8 transition-all duration-500 hover:-translate-y-1 ${
                pkg.popular
                  ? 'bg-gradient-to-b from-brand-500/10 to-dark-900 border-2 border-brand-500/50'
                  : 'bg-dark-900 border border-dark-800 hover:border-dark-600'
              }`}
            >
              {pkg.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 gold-gradient px-6 py-1.5 rounded-full text-dark-950 text-sm font-bold flex items-center gap-1">
                  <Sparkles className="w-4 h-4" />
                  Most Popular
                </div>
              )}
              <div className="mb-6">
                <h3 className="text-2xl font-display font-bold text-white mb-2">{pkg.name}</h3>
                <p className="text-dark-400 text-sm">{pkg.description}</p>
              </div>
              <div className="mb-8">
                <span className="text-dark-400 text-lg">$</span>
                <span className="text-5xl font-bold text-white">{pkg.price}</span>
              </div>
              <ul className="space-y-3 mb-8">
                {pkg.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-brand-500 flex-shrink-0 mt-0.5" />
                    <span className="text-dark-300 text-sm">{feature}</span>
                  </li>
                ))}
              </ul>
              <a
                href="#contact"
                className={`block text-center py-3.5 rounded-full font-semibold transition-all duration-300 ${
                  pkg.popular
                    ? 'gold-gradient text-dark-950 hover:opacity-90 shadow-lg shadow-brand-500/20'
                    : 'border-2 border-dark-600 text-white hover:border-brand-500 hover:text-brand-400'
                }`}
              >
                Choose {pkg.name}
              </a>
            </div>
          ))}
        </div>

        <p className="text-center text-dark-500 mt-8 text-sm">

        </p>
      </div>
    </section>
  )
}
