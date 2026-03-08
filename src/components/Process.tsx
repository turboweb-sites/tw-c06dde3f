import { Search, ClipboardList, Wrench, CheckCircle } from 'lucide-react'

const steps = [
  {
    icon: Search,
    step: '01',
    title: 'Inspection',
    description: 'We thoroughly inspect your vehicle to identify all imperfections, damage, and areas that need special attention.',
  },
  {
    icon: ClipboardList,
    step: '02',
    title: 'Custom Plan',
    description: 'Based on inspection, we create a tailored detailing plan with recommended services and transparent pricing.',
  },
  {
    icon: Wrench,
    step: '03',
    title: 'Detailing',
    description: 'Our certified technicians meticulously work on your vehicle using premium products and professional-grade equipment.',
  },
  {
    icon: CheckCircle,
    step: '04',
    title: 'Final Review',
    description: 'We do a comprehensive quality check under specialized lighting, ensuring every detail meets our high standards.',
  },
]

export default function Process() {
  return (
    <section className="py-24 lg:py-32 bg-dark-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-2 mb-4">
            <div className="h-px w-12 bg-brand-500" />
            <span className="text-brand-400 uppercase tracking-[0.3em] text-sm font-medium">How It Works</span>
            <div className="h-px w-12 bg-brand-500" />
          </div>
          <h2 className="text-4xl lg:text-5xl font-display font-bold text-white mb-4">
            Our <span className="text-gold-gradient">Process</span>
          </h2>
          <p className="text-dark-300 text-lg max-w-2xl mx-auto">
            We follow a systematic approach to ensure flawless results on every vehicle.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((item, index) => (
            <div key={item.step} className="relative group">
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-12 left-[60%] w-[80%] h-px bg-gradient-to-r from-brand-500/40 to-transparent" />
              )}
              <div className="bg-dark-950 border border-dark-800 rounded-2xl p-8 hover:border-brand-500/30 transition-all duration-500 relative z-10">
                <div className="text-5xl font-display font-bold text-dark-800 group-hover:text-dark-700 transition-colors mb-4">
                  {item.step}
                </div>
                <div className="w-14 h-14 gold-gradient rounded-xl flex items-center justify-center mb-5">
                  <item.icon className="w-7 h-7 text-dark-950" />
                </div>
                <h3 className="text-xl font-display font-bold text-white mb-3">{item.title}</h3>
                <p className="text-dark-400 text-sm leading-relaxed">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
