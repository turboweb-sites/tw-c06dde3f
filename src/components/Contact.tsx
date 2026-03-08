import { useState } from 'react'
import { MapPin, Phone, Mail, Clock, Send, CheckCircle } from 'lucide-react'

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', service: '', message: '' })
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
    setTimeout(() => setSubmitted(false), 5000)
    setFormData({ name: '', email: '', phone: '', service: '', message: '' })
  }

  const contactInfo = [
    { icon: MapPin, label: 'Location', value: '8421 Sunset Blvd, West Hollywood, CA 90069' },
    { icon: Phone, label: 'Phone', value: '(310) 555-1234' },
    { icon: Mail, label: 'Email', value: 'info@elitedetailing.com' },
    { icon: Clock, label: 'Hours', value: 'Mon–Sat: 8AM – 7PM  |  Sun: 9AM – 5PM' },
  ]

  return (
    <section id="contact" className="py-24 lg:py-32 bg-dark-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-2 mb-4">
            <div className="h-px w-12 bg-brand-500" />
            <span className="text-brand-400 uppercase tracking-[0.3em] text-sm font-medium">Get In Touch</span>
            <div className="h-px w-12 bg-brand-500" />
          </div>
          <h2 className="text-4xl lg:text-5xl font-display font-bold text-white mb-4">
            Book Your <span className="text-gold-gradient">Detail</span>
          </h2>
          <p className="text-dark-300 text-lg max-w-2xl mx-auto">
            Ready to give your car the treatment it deserves? Fill out the form below or give us a call.
          </p>
        </div>

        <div className="grid lg:grid-cols-5 gap-12">
          <div className="lg:col-span-3">
            {submitted ? (
              <div className="bg-dark-900 border border-brand-500/30 rounded-2xl p-12 text-center">
                <CheckCircle className="w-16 h-16 text-brand-500 mx-auto mb-4" />
                <h3 className="text-2xl font-display font-bold text-white mb-2">Thank You!</h3>
                <p className="text-dark-300">We've received your request and will get back to you within 24 hours.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="bg-dark-900 border border-dark-800 rounded-2xl p-8">
                <div className="grid sm:grid-cols-2 gap-5 mb-5">
                  <div>
                    <label className="block text-sm text-dark-400 mb-2 uppercase tracking-wider">Full Name *</label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={e => setFormData({...formData, name: e.target.value})}
                      className="w-full bg-dark-950 border border-dark-700 rounded-xl px-4 py-3.5 text-white placeholder-dark-500 focus:outline-none focus:border-brand-500 transition-colors"
                      placeholder="John Smith"
                    />
                  </div>
                  <div>
                    <label className="block text-sm text-dark-400 mb-2 uppercase tracking-wider">Email *</label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={e => setFormData({...formData, email: e.target.value})}
                      className="w-full bg-dark-950 border border-dark-700 rounded-xl px-4 py-3.5 text-white placeholder-dark-500 focus:outline-none focus:border-brand-500 transition-colors"
                      placeholder="john@email.com"
                    />
                  </div>
                </div>
                <div className="grid sm:grid-cols-2 gap-5 mb-5">
                  <div>
                    <label className="block text-sm text-dark-400 mb-2 uppercase tracking-wider">Phone</label>
                    <input
                      type="tel"
                      value={formData.phone}
                      onChange={e => setFormData({...formData, phone: e.target.value})}
                      className="w-full bg-dark-950 border border-dark-700 rounded-xl px-4 py-3.5 text-white placeholder-dark-500 focus:outline-none focus:border-brand-500 transition-colors"
                      placeholder="(310) 555-1234"
                    />
                  </div>
                  <div>
                    <label className="block text-sm text-dark-400 mb-2 uppercase tracking-wider">Service</label>
                    <select
                      value={formData.service}
                      onChange={e => setFormData({...formData, service: e.target.value})}
                      className="w-full bg-dark-950 border border-dark-700 rounded-xl px-4 py-3.5 text-white focus:outline-none focus:border-brand-500 transition-colors appearance-none"
                    >
                      <option value="">Select a service</option>
                      <option value="essential">Essential Package — $149</option>
                      <option value="premium">Premium Package — $349</option>
                      <option value="ultimate">Ultimate Package — $699</option>
                      <option value="ceramic">Ceramic Coating</option>
                      <option value="ppf">Paint Protection Film</option>
                      <option value="correction">Paint Correction</option>
                      <option value="other">Other / Custom</option>
                    </select>
                  </div>
                </div>
                <div className="mb-6">
                  <label className="block text-sm text-dark-400 mb-2 uppercase tracking-wider">Message</label>
                  <textarea
                    rows={4}
                    value={formData.message}
                    onChange={e => setFormData({...formData, message: e.target.value})}
                    className="w-full bg-dark-950 border border-dark-700 rounded-xl px-4 py-3.5 text-white placeholder-dark-500 focus:outline-none focus:border-brand-500 transition-colors resize-none"
                    placeholder="Tell us about your vehicle and what you're looking for..."
                  />
                </div>
                <button
                  type="submit"
                  className="w-full gold-gradient text-dark-950 py-4 rounded-full font-bold text-lg hover:opacity-90 transition-opacity duration-300 flex items-center justify-center gap-2 shadow-lg shadow-brand-500/20"
                >
                  <Send className="w-5 h-5" />
                  Send Request
                </button>
              </form>
            )}
          </div>

          <div className="lg:col-span-2 space-y-6">
            {contactInfo.map((item) => (
              <div key={item.label} className="flex items-start gap-4 bg-dark-900 border border-dark-800 rounded-xl p-5 hover:border-brand-500/30 transition-colors duration-300">
                <div className="w-12 h-12 gold-gradient rounded-xl flex items-center justify-center flex-shrink-0">
                  <item.icon className="w-5 h-5 text-dark-950" />
                </div>
                <div>
                  <div className="text-sm text-dark-500 uppercase tracking-wider mb-1">{item.label}</div>
                  <div className="text-white font-medium text-sm">{item.value}</div>
                </div>
              </div>
            ))}

            <div className="relative rounded-xl overflow-hidden h-64 border border-dark-800">
              <img
                src="https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=600&h=400&fit=crop"
                alt="West Hollywood, Los Angeles"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-dark-950/60 flex items-center justify-center">
                <div className="text-center">
                  <MapPin className="w-8 h-8 text-brand-400 mx-auto mb-2" />
                  <p className="text-white font-medium">West Hollywood, CA</p>
                  <p className="text-dark-400 text-sm">Serving all of Los Angeles</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
