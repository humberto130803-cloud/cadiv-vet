import { motion } from 'framer-motion'
import { FaWhatsapp } from 'react-icons/fa'
import { siteConfig } from '../siteConfig'

export default function CTA() {
  return (
    <section className="relative py-28 overflow-hidden isolate" style={{ WebkitTransform: 'translateZ(0)' }}>
      {/* Background */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1606787366850-de6330128bfc?w=1920&q=80"
          alt="Mascota feliz"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-[#0D2B45]/90" />
      </div>

      {/* Geometric lines */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-px h-full bg-[#6B9E8C]/10" />
        <div className="absolute top-0 right-1/4 w-px h-full bg-[#6B9E8C]/10" />
        <div className="absolute top-1/2 left-0 w-full h-px bg-[#6B9E8C]/10" />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="flex items-center justify-center gap-3 mb-6">
            <div className="w-8 h-px bg-[#6B9E8C]" />
            <span className="font-heading text-[#6B9E8C] text-xs tracking-[0.3em] uppercase font-light">
              Tu mascota merece lo mejor
            </span>
            <div className="w-8 h-px bg-[#6B9E8C]" />
          </div>

          <h2
            className="font-heading text-white font-light leading-tight mb-6"
            style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)' }}
          >
            ¿Listo para agendar
            <br />
            <span className="font-semibold text-[#8FBFAF]">una cita?</span>
          </h2>

          <p className="font-body text-white/70 text-base leading-relaxed mb-10 max-w-xl mx-auto">
            Contáctanos por WhatsApp y te asesoramos de inmediato. Nuestro equipo está listo para
            atender a tu mascota con la dedicación y precisión que se merece.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href={siteConfig.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-3 bg-[#6B9E8C] hover:bg-[#4A7B6A] text-white font-heading text-sm tracking-widest uppercase px-10 py-4 rounded transition-all duration-300"
            >
              <FaWhatsapp className="text-xl" />
              Escríbenos ahora
            </a>
            <a
              href={`tel:${siteConfig.phone}`}
              className="inline-flex items-center justify-center gap-3 border border-white/30 hover:border-[#6B9E8C] text-white font-heading text-sm tracking-widest uppercase px-10 py-4 rounded transition-all duration-300"
            >
              Llamar al {siteConfig.phone}
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
