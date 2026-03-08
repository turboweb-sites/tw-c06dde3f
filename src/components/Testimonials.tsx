import { Star, Quote, ArrowRight } from 'lucide-react'
import { useLocation } from 'wouter'

const reviews = [
  {
    name: 'Michael Torres',
    role: 'BMW M4 Owner',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face',
    text: 'Absolutely blown away by the results. My M4 looks better than the day I bought it. The paint correction was flawless — zero swirl marks. These guys are true artists.',
    rating: 5,
  },
  {
    name: 'Sarah Chen',
    role: 'Tesla Model S Owner',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop&crop=face',
    text: "I've been to many detailers in LA, and Elite is by far the best. The ceramic coating they applied has kept my Tesla looking pristine for months. Worth every penny.",
    rating: 5,
  },
  {
    name: 'David Rodriguez',
    role: 'Porsche 911 Owner',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face',
    text: "Trusted them with my 911 GT3 and couldn't be happier. Meticulous work, professional team, and the attention to detail is second to none. Highly recommend!",
    rating: 5,
  },
]

export default function Testimonials() {
  const [, setLocation] = useLocation()

  return (
    <section id="testimonials" className="py-24 lg:py-32 bg-dark-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-2 mb-4">
            <div className="h-px w-12 bg-brand-500" />
            <span className="text-brand-400 uppercase tracking-[0.3em] text-sm font-medium">Testimonials</span>
            <div className="h-px w-12 bg-brand-500" />
          </div>
          <h2 className="text-4xl lg:text-5xl font-display font-bold text-white mb-4">
            What Our Clients <span className="text-gold-gradient">Say</span>
          </h2>
          <p className="text-dark-300 text-lg max-w-2xl mx-auto">
            Don't just take our word for it — hear from car enthusiasts who trust us with their prized vehicles.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {reviews.map((review) => (
            <div key={review.name} className="bg-dark-950 border border-dark-800 rounded-2xl p-8 hover:border-brand-500/30 transition-all duration-500">
              <Quote className="w-10 h-10 text-brand-500/20 mb-4" />
              <div className="flex gap-1 mb-4">
                {Array.from({ length: review.rating }).map((_, i) => (
                  <Star key={i} className="w-5 h-5 text-brand-400 fill-brand-400" />
                ))}
              </div>
              <p className="text-dark-300 leading-relaxed mb-6 text-sm italic">
                "{review.text}"
              </p>
              <div className="flex items-center gap-4 pt-4 border-t border-dark-800">
                <img
                  src={review.avatar}
                  alt={review.name}
                  className="w-12 h-12 rounded-full object-cover border-2 border-brand-500/30"
                />
                <div>
                  <div className="text-white font-semibold">{review.name}</div>
                  <div className="text-dark-500 text-sm">{review.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <button
            onClick={() => {
              setLocation('/reviews')
              window.scrollTo({ top: 0, behavior: 'smooth' })
            }}
            className="inline-flex items-center gap-2 border-2 border-dark-600 text-white px-8 py-3.5 rounded-full text-lg font-medium hover:border-brand-500 hover:text-brand-400 transition-all duration-300"
          >
            View All Reviews
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </section>
  )
}
