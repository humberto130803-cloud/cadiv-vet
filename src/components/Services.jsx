import { motion } from 'framer-motion'
import {
  FaMicroscope,
  FaHospitalSymbol,
  FaRibbon,
  FaBolt,
  FaStethoscope,
  FaBed,
  FaVial,
} from 'react-icons/fa'
import { siteConfig } from '../siteConfig'

const iconMap = {
  microscope: FaMicroscope,
  surgery: FaHospitalSymbol,
  cancer: FaRibbon,
  emergency: FaBolt,
  consult: FaStethoscope,
  hospital: FaBed,
  lab: FaVial,
}

export default function Services() {
  return (
    <section id="servicios" className="bg-[#0D2B45] py-24">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="flex items-center justify-center gap-3 mb-4"
          >
            <div className="w-8 h-px bg-[#6B9E8C]" />
            <span className="font-heading text-[#6B9E8C] text-xs tracking-[0.3em] uppercase font-light">
              Lo que hacemos
            </span>
            <div className="w-8 h-px bg-[#6B9E8C]" />
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="font-heading text-white font-light"
            style={{ fontSize: 'clamp(2rem, 4vw, 3rem)' }}
          >
            Nuestros <span className="font-semibold text-[#8FBFAF]">Servicios</span>
          </motion.h2>
        </div>

        {/* Services grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-px bg-white/10">
          {siteConfig.services.map((service, i) => {
            const Icon = iconMap[service.icon] || FaStethoscope
            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="bg-[#0D2B45] p-8 hover:bg-[#163D5F] transition-colors duration-300 group"
              >
                <div className="w-12 h-12 border border-[#6B9E8C]/40 rounded flex items-center justify-center mb-6 group-hover:border-[#6B9E8C] transition-colors duration-300">
                  <Icon className="text-[#6B9E8C] text-lg" />
                </div>
                <h3 className="font-heading text-white font-semibold text-base tracking-wide mb-3">
                  {service.title}
                </h3>
                <p className="font-body text-white/50 text-sm leading-relaxed">
                  {service.description}
                </p>
              </motion.div>
            )
          })}

          {/* CTA tile */}
          <motion.a
            href={siteConfig.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: siteConfig.services.length * 0.08 }}
            className="bg-[#6B9E8C] p-8 flex flex-col items-start justify-end hover:bg-[#4A7B6A] transition-colors duration-300 min-h-[200px]"
          >
            <div className="font-heading text-white font-semibold text-base tracking-wide mb-2">
              ¿Necesitas orientación?
            </div>
            <div className="font-body text-white/80 text-sm mb-4">
              Escríbenos y te asesoramos de inmediato.
            </div>
            <div className="font-heading text-white text-xs tracking-widest uppercase border-b border-white/50 pb-0.5">
              Contactar ahora →
            </div>
          </motion.a>
        </div>
      </div>
    </section>
  )
}
