import { ArrowDown, Star, Shield, Clock } from 'lucide-react'

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?w=1920&h=1080&fit=crop"
          alt="Premium car detailing"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-dark-950 via-dark-950/85 to-dark-950/40" />
        <div className="absolute inset-0 bg-gradient-to-t from-dark-950 via-transparent to-transparent" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16">
        <div className="max-w-3xl">
          <div className="flex items-center gap-2 mb-6">
            <div className="h-px w-12 bg-brand-500" />
            <span className="text-brand-400 uppercase tracking-[0.3em] text-sm font-medium">Premium Auto Care</span>
          </div>
          
          <h1 className="text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-display font-bold text-white leading-[0.95] mb-6">
            Your Car
            <br />
            Deserves
            <br />
            <span className="text-gold-gradient">Perfection</span>
          </h1>

          <p className="text-lg sm:text-xl text-dark-300 max-w-xl mb-10 leading-relaxed font-light">
            Los Angeles' most trusted detailing studio. We bring showroom-quality finishes to every vehicle, using cutting-edge techniques and premium products.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 mb-16">
            <a href="#contact" className="gold-gradient text-dark-950 px-8 py-4 rounded-full text-lg font-semibold hover:opacity-90 transition-all duration-300 text-center shadow-lg shadow-brand-500/20">
              Get Free Quote
            </a>
            <a href="#services" className="border-2 border-dark-600 text-white px-8 py-4 rounded-full text-lg font-medium hover:border-brand-500 hover:text-brand-400 transition-all duration-300 text-center">
              Our Services
            </a>
          </div>

          <div className="grid grid-cols-3 gap-6 max-w-lg">
            <div className="text-center">
              <div className="flex justify-center mb-2">
                <Star className="w-5 h-5 text-brand-400" />
              </div>
              <div className="text-2xl font-bold text-white">4.9</div>
              <div className="text-xs text-dark-400 uppercase tracking-wider">Rating</div>
            </div>
            <div className="text-center border-x border-dark-700">
              <div className="flex justify-center mb-2">
                <Shield className="w-5 h-5 text-brand-400" />
              </div>
              <div className="text-2xl font-bold text-white">12+</div>
              <div className="text-xs text-dark-400 uppercase tracking-wider">Years</div>
            </div>
            <div className="text-center">
              <div className="flex justify-center mb-2">
                <Clock className="w-5 h-5 text-brand-400" />
              </div>
              <div className="text-2xl font-bold text-white">5K+</div>
              <div className="text-xs text-dark-400 uppercase tracking-wider">Cars Done</div>
            </div>
          </div>
        </div>
      </div>

      <a href="#about" className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 animate-bounce">
        <ArrowDown className="w-6 h-6 text-brand-400" />
      </a>
    </section>
  )
}