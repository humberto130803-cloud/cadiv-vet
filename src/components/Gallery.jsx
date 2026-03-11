import { motion } from 'framer-motion'

const images = [
  {
    src: 'https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=800&q=80',
    alt: 'Perro en clínica veterinaria',
    label: 'Atención personalizada',
  },
  {
    src: 'https://images.unsplash.com/photo-1548199973-03cce0bbc87b?w=800&q=80',
    alt: 'Perros felices',
    label: 'Salud y bienestar',
  },
  {
    src: 'https://images.unsplash.com/photo-1583337130417-3346a1be7dee?w=800&q=80',
    alt: 'Veterinaria con gato',
    label: 'Diagnóstico especializado',
  },
  {
    src: '/maps_photo_1.jpg',
    alt: 'CADIV instalaciones',
    label: 'Nuestras instalaciones',
  },
]

export default function Gallery() {
  return (
    <section className="bg-[#071828] py-24 overflow-hidden isolate" style={{ WebkitTransform: 'translateZ(0)' }}>
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="flex items-center justify-center gap-3 mb-12"
        >
          <div className="w-8 h-px bg-[#6B9E8C]" />
          <span className="font-heading text-[#6B9E8C] text-xs tracking-[0.3em] uppercase font-light">
            Galería
          </span>
          <div className="w-8 h-px bg-[#6B9E8C]" />
        </motion.div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-2">
          {images.map((img, i) => (
            <motion.div
              key={img.alt}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="relative overflow-hidden group aspect-square"
            >
              <img
                src={img.src}
                alt={img.alt}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#071828]/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                <span className="font-heading text-white text-xs tracking-widest uppercase">
                  {img.label}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
