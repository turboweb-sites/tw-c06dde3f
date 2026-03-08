import { useState } from 'react'
import { X, ChevronLeft, ChevronRight } from 'lucide-react'

const galleryImages = [
  { src: 'https://images.unsplash.com/photo-1553440569-bcc63803a83d?w=800&h=600&fit=crop', alt: 'Black sports car after ceramic coating' },
  { src: 'https://images.unsplash.com/photo-1542362567-b07e54358753?w=800&h=600&fit=crop', alt: 'Interior detailing leather seats' },
  { src: 'https://images.unsplash.com/photo-1614200187524-dc4b892acf16?w=800&h=600&fit=crop', alt: 'Red Ferrari freshly detailed' },
  { src: 'https://images.unsplash.com/photo-1563720223185-11003d516935?w=800&h=600&fit=crop', alt: 'Paint correction process' },
  { src: 'https://images.unsplash.com/photo-1549317661-bd32c8ce0afe?w=800&h=600&fit=crop', alt: 'Wheel detailing close-up' },
  { src: 'https://images.unsplash.com/photo-1583121274602-3e2820c69888?w=800&h=600&fit=crop', alt: 'Luxury car showroom finish' },
  { src: 'https://images.unsplash.com/photo-1603584173870-7f23fdae1b7a?w=800&h=600&fit=crop', alt: 'Porsche after full detail' },
  { src: 'https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=800&h=600&fit=crop', alt: 'Classic muscle car restored' },
]

export default function Gallery() {
  const [lightbox, setLightbox] = useState<number | null>(null)

  const openLightbox = (index: number) => setLightbox(index)
  const closeLightbox = () => setLightbox(null)
  const prevImage = () => setLightbox(prev => prev !== null ? (prev - 1 + galleryImages.length) % galleryImages.length : null)
  const nextImage = () => setLightbox(prev => prev !== null ? (prev + 1) % galleryImages.length : null)

  return (
    <section id="gallery" className="py-24 lg:py-32 bg-dark-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-2 mb-4">
            <div className="h-px w-12 bg-brand-500" />
            <span className="text-brand-400 uppercase tracking-[0.3em] text-sm font-medium">Our Work</span>
            <div className="h-px w-12 bg-brand-500" />
          </div>
          <h2 className="text-4xl lg:text-5xl font-display font-bold text-white mb-4">
            Before & <span className="text-gold-gradient">After</span>
          </h2>
          <p className="text-dark-300 text-lg max-w-2xl mx-auto">
            See the transformations we deliver every day. Every car tells a story — here's what ours look like.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
          {galleryImages.map((img, index) => (
            <div
              key={index}
              onClick={() => openLightbox(index)}
              className="relative group cursor-pointer rounded-xl overflow-hidden aspect-square"
            >
              <img src={img.src} alt={img.alt} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
              <div className="absolute inset-0 bg-dark-950/0 group-hover:bg-dark-950/50 transition-all duration-300 flex items-center justify-center">
                <span className="text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-sm font-medium uppercase tracking-wider">View</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {lightbox !== null && (
        <div className="fixed inset-0 z-50 bg-dark-950/95 flex items-center justify-center p-4" onClick={closeLightbox}>
          <button onClick={(e) => { e.stopPropagation(); closeLightbox() }} className="absolute top-6 right-6 text-white hover:text-brand-400 transition-colors">
            <X className="w-8 h-8" />
          </button>
          <button onClick={(e) => { e.stopPropagation(); prevImage() }} className="absolute left-4 top-1/2 -translate-y-1/2 text-white hover:text-brand-400 transition-colors bg-dark-900/50 rounded-full p-2">
            <ChevronLeft className="w-8 h-8" />
          </button>
          <button onClick={(e) => { e.stopPropagation(); nextImage() }} className="absolute right-4 top-1/2 -translate-y-1/2 text-white hover:text-brand-400 transition-colors bg-dark-900/50 rounded-full p-2">
            <ChevronRight className="w-8 h-8" />
          </button>
          <img
            src={galleryImages[lightbox].src}
            alt={galleryImages[lightbox].alt}
            className="max-w-full max-h-[85vh] rounded-xl object-contain"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </section>
  )
}
