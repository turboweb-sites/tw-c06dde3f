import { useState } from 'react'
import { Star, Quote, Filter, ThumbsUp, Car, Calendar, MapPin, ArrowRight } from 'lucide-react'
import { useLocation } from 'wouter'
import Header from '../components/Header'
import Footer from '../components/Footer'

const allReviews = [
  {
    name: 'Michael Torres',
    role: 'BMW M4 Owner',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face',
    text: 'Absolutely blown away by the results. My M4 looks better than the day I bought it. The paint correction was flawless — zero swirl marks. These guys are true artists.',
    rating: 5,
    service: 'Paint Correction',
    date: 'December 2024',
    helpful: 47,
  },
  {
    name: 'Sarah Chen',
    role: 'Tesla Model S Owner',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop&crop=face',
    text: "I've been to many detailers in LA, and Elite is by far the best. The ceramic coating they applied has kept my Tesla looking pristine for months. Worth every penny.",
    rating: 5,
    service: 'Ceramic Coating',
    date: 'November 2024',
    helpful: 35,
  },
  {
    name: 'David Rodriguez',
    role: 'Porsche 911 Owner',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face',
    text: "Trusted them with my 911 GT3 and couldn't be happier. Meticulous work, professional team, and the attention to detail is second to none. Highly recommend!",
    rating: 5,
    service: 'Full Detail',
    date: 'November 2024',
    helpful: 52,
  },
  {
    name: 'Jennifer Walsh',
    role: 'Mercedes GLE Owner',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face',
    text: 'The interior deep clean was incredible. They removed stains I thought were permanent, and the leather conditioning brought my seats back to life. My car smells amazing now.',
    rating: 5,
    service: 'Interior Clean',
    date: 'October 2024',
    helpful: 28,
  },
  {
    name: 'James Patterson',
    role: 'Audi RS6 Owner',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop&crop=face',
    text: 'Had the PPF installed on my RS6 and the fitment is perfect — no bubbles, no edges lifting. They took their time and the result is seamless. Great communication throughout.',
    rating: 5,
    service: 'PPF Installation',
    date: 'October 2024',
    helpful: 41,
  },
  {
    name: 'Amanda Foster',
    role: 'Range Rover Owner',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop&crop=face',
    text: 'I bring my Range Rover here every month for the Essential package. Consistent quality every single time. The team is friendly, punctual, and always goes the extra mile.',
    rating: 5,
    service: 'Essential Package',
    date: 'September 2024',
    helpful: 19,
  },
  {
    name: 'Robert Kim',
    role: 'Lamborghini Huracán Owner',
    avatar: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=100&h=100&fit=crop&crop=face',
    text: 'The Ultimate package on my Huracán was worth every dollar. Multi-stage paint correction plus ceramic coating — the car literally glows. People stop and stare everywhere I go.',
    rating: 5,
    service: 'Ultimate Package',
    date: 'September 2024',
    helpful: 63,
  },
  {
    name: 'Lisa Nakamura',
    role: 'Lexus LC500 Owner',
    avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=100&h=100&fit=crop&crop=face',
    text: 'I was nervous about having my LC500 detailed but Elite put me at ease immediately. Professional from start to finish. The ceramic coat has been holding up beautifully after 6 months.',
    rating: 5,
    service: 'Ceramic Coating',
    date: 'August 2024',
    helpful: 31,
  },
  {
    name: 'Marcus Johnson',
    role: 'Ford Mustang GT Owner',
    avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=100&h=100&fit=crop&crop=face',
    text: 'Had some nasty swirl marks and light scratches on my Mustang. After their paint correction, the paint looks glass-smooth. Incredible transformation — you need to see it to believe it.',
    rating: 5,
    service: 'Paint Correction',
    date: 'August 2024',
    helpful: 37,
  },
  {
    name: 'Emily Richardson',
    role: 'Cadillac Escalade Owner',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&h=100&fit=crop&crop=face',
    text: 'With three kids, my Escalade was a disaster inside. The team at Elite worked magic — deep cleaned every inch and even got crayon out of the seats. Can not recommend them enough!',
    rating: 5,
    service: 'Interior Clean',
    date: 'July 2024',
    helpful: 44,
  },
  {
    name: 'Carlos Mendez',
    role: 'Chevrolet Corvette Owner',
    avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=100&h=100&fit=crop&crop=face',
    text: 'Got the Premium package for my C8 Corvette. The clay bar treatment and wax made the paint pop like crazy. Engine bay detail was a nice bonus — everything looks showroom fresh.',
    rating: 5,
    service: 'Premium Package',
    date: 'July 2024',
    helpful: 26,
  },
  {
    name: 'Rachel Thompson',
    role: 'BMW X5 Owner',
    avatar: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=100&h=100&fit=crop&crop=face',
    text: 'First time customer and I am now a client for life. The attention to detail is remarkable — they even cleaned areas I did not know could be cleaned. Fair pricing for exceptional work.',
    rating: 4,
    service: 'Full Detail',
    date: 'June 2024',
    helpful: 22,
  },
]

const serviceFilters = ['All', 'Ceramic Coating', 'Paint Correction', 'Interior Clean', 'PPF Installation', 'Full Detail', 'Essential Package', 'Premium Package', 'Ultimate Package']

export default function Reviews() {
  const [activeFilter, setActiveFilter] = useState('All')
  const [, setLocation] = useLocation()

  const filteredReviews = activeFilter === 'All'
    ? allReviews
    : allReviews.filter(r => r.service === activeFilter)

  const averageRating = (allReviews.reduce((sum, r) => sum + r.rating, 0) / allReviews.length).toFixed(1)

  return (
    <div className="min-h-screen bg-dark-950">
      <Header />

      {/* Hero Banner */}
      <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-28 overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1619405399517-d7fce0f13302?w=1920&h=600&fit=crop"
            alt="Luxury cars"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-dark-950 via-dark-950/90 to-dark-950/70" />
          <div className="absolute inset-0 bg-gradient-to-t from-dark-950 via-transparent to-dark-950/30" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 mb-4">
            <div className="h-px w-12 bg-brand-500" />
            <span className="text-brand-400 uppercase tracking-[0.3em] text-sm font-medium">Client Reviews</span>
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-display font-bold text-white leading-tight mb-6">
            What Our Clients
            <br />
            <span className="text-gold-gradient">Say About Us</span>
          </h1>
          <p className="text-dark-300 text-lg max-w-2xl leading-relaxed">
            Real reviews from real car enthusiasts. See why we're the highest-rated detailing studio in Los Angeles.
          </p>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="bg-dark-900 border-y border-dark-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="flex items-center justify-center gap-2 mb-2">
                <Star className="w-7 h-7 text-brand-400 fill-brand-400" />
                <span className="text-4xl font-bold text-white">{averageRating}</span>
              </div>
              <p className="text-dark-400 text-sm uppercase tracking-wider">Average Rating</p>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-white mb-2">500+</div>
              <p className="text-dark-400 text-sm uppercase tracking-wider">Total Reviews</p>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-white mb-2">98%</div>
              <p className="text-dark-400 text-sm uppercase tracking-wider">Would Recommend</p>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-white mb-2">5K+</div>
              <p className="text-dark-400 text-sm uppercase tracking-wider">Happy Clients</p>
            </div>
          </div>
        </div>
      </section>

      {/* Rating Breakdown */}
      <section className="bg-dark-950 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-12">
            {/* Rating Bars */}
            <div className="bg-dark-900 border border-dark-800 rounded-2xl p-8">
              <h3 className="text-xl font-display font-bold text-white mb-6">Rating Breakdown</h3>
              {[
                { stars: 5, percent: 92, count: 460 },
                { stars: 4, percent: 6, count: 30 },
                { stars: 3, percent: 1.5, count: 7 },
                { stars: 2, percent: 0.4, count: 2 },
                { stars: 1, percent: 0.1, count: 1 },
              ].map(item => (
                <div key={item.stars} className="flex items-center gap-3 mb-3">
                  <span className="text-sm text-dark-300 w-4">{item.stars}</span>
                  <Star className="w-4 h-4 text-brand-400 fill-brand-400" />
                  <div className="flex-1 h-2.5 bg-dark-800 rounded-full overflow-hidden">
                    <div
                      className="h-full gold-gradient rounded-full transition-all duration-700"
                      style={{ width: `${item.percent}%` }}
                    />
                  </div>
                  <span className="text-sm text-dark-500 w-10 text-right">{item.count}</span>
                </div>
              ))}
            </div>

            {/* Highlights */}
            <div className="lg:col-span-2 grid sm:grid-cols-3 gap-4">
              <div className="bg-dark-900 border border-dark-800 rounded-2xl p-6 hover:border-brand-500/30 transition-colors duration-300">
                <Car className="w-8 h-8 text-brand-500 mb-4" />
                <h4 className="text-lg font-display font-bold text-white mb-2">Expert Technicians</h4>
                <p className="text-dark-400 text-sm leading-relaxed">
                  Certified professionals with years of experience working on all makes and models.
                </p>
              </div>
              <div className="bg-dark-900 border border-dark-800 rounded-2xl p-6 hover:border-brand-500/30 transition-colors duration-300">
                <ThumbsUp className="w-8 h-8 text-brand-500 mb-4" />
                <h4 className="text-lg font-display font-bold text-white mb-2">Satisfaction Guaranteed</h4>
                <p className="text-dark-400 text-sm leading-relaxed">
                  If you're not 100% satisfied, we'll re-detail your vehicle at no extra charge.
                </p>
              </div>
              <div className="bg-dark-900 border border-dark-800 rounded-2xl p-6 hover:border-brand-500/30 transition-colors duration-300">
                <MapPin className="w-8 h-8 text-brand-500 mb-4" />
                <h4 className="text-lg font-display font-bold text-white mb-2">#1 in Los Angeles</h4>
                <p className="text-dark-400 text-sm leading-relaxed">
                  Voted the best detailing studio in Southern California for 5 consecutive years.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Filter & Reviews */}
      <section className="py-16 bg-dark-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Filter */}
          <div className="flex items-center gap-3 mb-10 flex-wrap">
            <Filter className="w-5 h-5 text-brand-500" />
            <span className="text-dark-400 text-sm uppercase tracking-wider mr-2">Filter by service:</span>
            {serviceFilters.map(filter => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                  activeFilter === filter
                    ? 'gold-gradient text-dark-950'
                    : 'bg-dark-800 text-dark-300 hover:bg-dark-700 hover:text-white border border-dark-700'
                }`}
              >
                {filter}
              </button>
            ))}
          </div>

          {/* Reviews Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredReviews.map((review, index) => (
              <div
                key={index}
                className="bg-dark-950 border border-dark-800 rounded-2xl p-8 hover:border-brand-500/30 transition-all duration-500 hover:-translate-y-1 flex flex-col"
              >
                <Quote className="w-10 h-10 text-brand-500/20 mb-4" />
                <div className="flex gap-1 mb-3">
                  {Array.from({ length: review.rating }).map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-brand-400 fill-brand-400" />
                  ))}
                  {Array.from({ length: 5 - review.rating }).map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-dark-700" />
                  ))}
                </div>
                <p className="text-dark-300 leading-relaxed mb-5 text-sm italic flex-1">
                  "{review.text}"
                </p>
                <div className="flex items-center gap-2 mb-5">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-brand-500/10 border border-brand-500/20 rounded-full text-brand-400 text-xs font-medium">
                    <Car className="w-3 h-3" />
                    {review.service}
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-dark-500 text-xs">
                    <Calendar className="w-3 h-3" />
                    {review.date}
                  </span>
                </div>
                <div className="flex items-center justify-between pt-5 border-t border-dark-800">
                  <div className="flex items-center gap-3">
                    <img
                      src={review.avatar}
                      alt={review.name}
                      className="w-11 h-11 rounded-full object-cover border-2 border-brand-500/30"
                    />
                    <div>
                      <div className="text-white font-semibold text-sm">{review.name}</div>
                      <div className="text-dark-500 text-xs">{review.role}</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5 text-dark-500 text-xs">
                    <ThumbsUp className="w-3.5 h-3.5" />
                    <span>{review.helpful}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {filteredReviews.length === 0 && (
            <div className="text-center py-16">
              <p className="text-dark-400 text-lg">No reviews found for this service. Try a different filter.</p>
            </div>
          )}
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-dark-950">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-4xl font-display font-bold text-white mb-4">
            Ready to Experience the <span className="text-gold-gradient">Elite Difference</span>?
          </h2>
          <p className="text-dark-300 text-lg mb-8 max-w-2xl mx-auto">
            Join thousands of satisfied car owners. Book your appointment today and see why we're the most trusted detailing studio in Los Angeles.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => { setLocation('/'); setTimeout(() => { const el = document.querySelector('#contact'); if (el) el.scrollIntoView({ behavior: 'smooth' }) }, 100) }}
              className="gold-gradient text-dark-950 px-8 py-4 rounded-full text-lg font-semibold hover:opacity-90 transition-all duration-300 flex items-center justify-center gap-2 shadow-lg shadow-brand-500/20"
            >
              Book Now
              <ArrowRight className="w-5 h-5" />
            </button>
            <a
              href="tel:+13105551234"
              className="border-2 border-dark-600 text-white px-8 py-4 rounded-full text-lg font-medium hover:border-brand-500 hover:text-brand-400 transition-all duration-300 text-center"
            >
              Call (310) 555-1234
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
