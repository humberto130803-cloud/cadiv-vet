import { motion } from 'framer-motion'
import { FaWhatsapp, FaPhoneAlt } from 'react-icons/fa'
import { siteConfig } from '../siteConfig'

export default function Hero() {
  return (
    <section
      id="inicio"
      className="relative min-h-[100dvh] flex items-center overflow-hidden isolate"
      style={{ WebkitTransform: 'translateZ(0)' }}
    >
      {/* Background image */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=1920&q=80"
          alt="Clínica veterinaria"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#071828]/95 via-[#0D2B45]/80 to-[#071828]/50" />
      </div>

      {/* Geometric accent */}
      <div className="absolute top-0 right-0 w-1/2 h-full z-0 pointer-events-none">
        <div className="absolute top-1/4 right-0 w-px h-64 bg-[#6B9E8C]/30" />
        <div className="absolute top-1/3 right-16 w-px h-32 bg-[#6B9E8C]/20" />
        <div className="absolute bottom-1/4 right-8 w-32 h-px bg-[#6B9E8C]/20" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 pt-28 pb-20">
        <div className="max-w-2xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="flex items-center gap-3 mb-8"
          >
            <div className="w-8 h-px bg-[#6B9E8C]" />
            <span className="font-heading text-[#6B9E8C] text-xs tracking-[0.3em] uppercase font-light">
              Ciudad de Panamá
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="font-heading text-white font-light leading-tight mb-6"
            style={{ fontSize: 'clamp(2.5rem, 6vw, 4.5rem)', letterSpacing: '-0.01em' }}
          >
            Diagnóstico Integral
            <br />
            <span className="font-semibold text-[#8FBFAF]">para tu Mascota</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="font-body text-white/70 text-lg font-light leading-relaxed mb-10 max-w-lg"
          >
            En CADIV combinamos tecnología diagnóstica avanzada con especialistas veterinarios para
            brindar la atención médica que tu mascota merece.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <a
              href={siteConfig.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-3 bg-[#6B9E8C] hover:bg-[#4A7B6A] text-white font-heading text-sm tracking-widest uppercase px-8 py-4 rounded transition-all duration-300"
            >
              <FaWhatsapp className="text-xl" />
              Escríbenos por WhatsApp
            </a>
            <a
              href={`tel:${siteConfig.phone}`}
              className="inline-flex items-center justify-center gap-3 border border-white/30 hover:border-[#6B9E8C] text-white font-heading text-sm tracking-widest uppercase px-8 py-4 rounded transition-all duration-300"
            >
              <FaPhoneAlt className="text-sm" />
              {siteConfig.phone}
            </a>
          </motion.div>

          {/* Trust indicators */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.6 }}
            className="mt-16 flex items-center gap-8"
          >
            {[
              { num: '7+', label: 'Especialidades' },
              { num: '24h', label: 'Emergencias' },
              { num: '100%', label: 'Dedicación' },
            ].map((item) => (
              <div key={item.label} className="text-center">
                <div className="font-heading text-2xl font-semibold text-[#8FBFAF]">{item.num}</div>
                <div className="font-body text-white/50 text-xs tracking-widest uppercase mt-1">{item.label}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
      >
        <span className="font-heading text-white/30 text-xs tracking-widest uppercase">Scroll</span>
        <motion.div
          className="w-px h-8 bg-gradient-to-b from-white/30 to-transparent"
          animate={{ scaleY: [1, 0.5, 1] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
        />
      </motion.div>
    </section>
  )
}
