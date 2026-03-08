import { Award, Users, Sparkles, ThumbsUp } from 'lucide-react'

const stats = [
  { icon: Award, value: '12+', label: 'Years of Experience' },
  { icon: Users, value: '5,000+', label: 'Happy Clients' },
  { icon: Sparkles, value: '100%', label: 'Satisfaction Rate' },
  { icon: ThumbsUp, value: '500+', label: 'Five-Star Reviews' },
]

export default function About() {
  return (
    <section id="about" className="py-24 lg:py-32 bg-dark-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="relative">
            <div className="relative rounded-2xl overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1520340356584-f9917d1eea6f?w=800&h=600&fit=crop"
                alt="Detailing professional at work"
                className="w-full h-[500px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-dark-950/50 to-transparent" />
            </div>
            <div className="absolute -bottom-6 -right-6 bg-dark-900 border border-dark-700 rounded-xl p-6 shadow-2xl">
              <div className="text-3xl font-bold text-gold-gradient font-display">Since 2012</div>
              <div className="text-dark-400 text-sm mt-1">Serving Los Angeles</div>
            </div>
          </div>

          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="h-px w-12 bg-brand-500" />
              <span className="text-brand-400 uppercase tracking-[0.3em] text-sm font-medium">Who We Are</span>
            </div>
            <h2 className="text-4xl lg:text-5xl font-display font-bold text-white mb-6 leading-tight">
              Passion for
              <br />
              <span className="text-gold-gradient">Automotive Beauty</span>
            </h2>
            <p className="text-dark-300 text-lg leading-relaxed mb-6">
              At Elite Detailing, we don't just clean cars — we restore them to their original glory. Our team of certified professionals uses only premium-grade products and the latest techniques in paint correction, ceramic coating, and interior restoration.
            </p>
            <p className="text-dark-400 leading-relaxed mb-10">
              Founded in Los Angeles, we've built our reputation on meticulous attention to detail and unwavering commitment to quality. From daily drivers to exotic supercars, every vehicle receives the same level of care and craftsmanship that has made us the top-rated detailing studio in Southern California.
            </p>

            <div className="grid grid-cols-2 gap-6">
              {stats.map((stat) => (
                <div key={stat.label} className="bg-dark-900/50 border border-dark-800 rounded-xl p-5 hover:border-brand-500/30 transition-colors duration-300">
                  <stat.icon className="w-6 h-6 text-brand-500 mb-3" />
                  <div className="text-2xl font-bold text-white">{stat.value}</div>
                  <div className="text-dark-400 text-sm mt-1">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
