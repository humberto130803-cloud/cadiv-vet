import { motion } from 'framer-motion'
import { FaMapMarkerAlt, FaPhone, FaWhatsapp, FaClock } from 'react-icons/fa'
import { siteConfig } from '../siteConfig'

export default function Location() {
  return (
    <section id="ubicacion" className="bg-[#0D2B45] py-24">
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
              Encuéntranos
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
            Ubicación y <span className="font-semibold text-[#8FBFAF]">Horarios</span>
          </motion.h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Info cards */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-4"
          >
            <div className="border border-[#6B9E8C]/20 rounded-lg p-6 hover:border-[#6B9E8C]/40 transition-colors">
              <div className="flex items-start gap-4">
                <FaMapMarkerAlt className="text-[#6B9E8C] text-lg mt-0.5 shrink-0" />
                <div>
                  <div className="font-heading text-white text-sm font-semibold tracking-wide mb-1">Dirección</div>
                  <div className="font-body text-white/60 text-sm leading-relaxed">{siteConfig.address}</div>
                </div>
              </div>
            </div>

            <div className="border border-[#6B9E8C]/20 rounded-lg p-6 hover:border-[#6B9E8C]/40 transition-colors">
              <div className="flex items-start gap-4">
                <FaPhone className="text-[#6B9E8C] text-lg mt-0.5 shrink-0" />
                <div>
                  <div className="font-heading text-white text-sm font-semibold tracking-wide mb-1">Teléfono</div>
                  <a
                    href={`tel:${siteConfig.phone}`}
                    className="font-body text-white/60 text-sm hover:text-[#6B9E8C] transition-colors"
                  >
                    {siteConfig.phone}
                  </a>
                </div>
              </div>
            </div>

            <div className="border border-[#6B9E8C]/20 rounded-lg p-6 hover:border-[#6B9E8C]/40 transition-colors">
              <div className="flex items-start gap-4">
                <FaWhatsapp className="text-[#6B9E8C] text-lg mt-0.5 shrink-0" />
                <div>
                  <div className="font-heading text-white text-sm font-semibold tracking-wide mb-1">WhatsApp</div>
                  <a
                    href={siteConfig.whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-body text-white/60 text-sm hover:text-[#6B9E8C] transition-colors"
                  >
                    {siteConfig.whatsappRaw}
                  </a>
                </div>
              </div>
            </div>

            <div className="border border-[#6B9E8C]/20 rounded-lg p-6">
              <div className="flex items-start gap-4">
                <FaClock className="text-[#6B9E8C] text-lg mt-0.5 shrink-0" />
                <div className="w-full">
                  <div className="font-heading text-white text-sm font-semibold tracking-wide mb-3">Horarios</div>
                  <div className="space-y-2">
                    {siteConfig.hours.map((h) => (
                      <div key={h.day} className="flex justify-between items-center">
                        <span className="font-body text-white/60 text-sm">{h.day}</span>
                        <span className="font-heading text-[#8FBFAF] text-sm font-semibold">{h.time}</span>
                      </div>
                    ))}
                  </div>
                  <p className="font-body text-white/30 text-xs mt-3 italic">
                    * Horarios sujetos a confirmación. Contáctenos para más información.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Map */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="rounded-lg overflow-hidden border border-[#6B9E8C]/20 h-[400px] relative"
          >
            <iframe
              title="Ubicación CADIV"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d62857.99!2d-79.5499!3d8.9936!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8faca8b17a28a475%3A0x28a9c5cf56df0e14!2sMillennium%20Park%2C%20Ciudad%20de%20Panam%C3%A1!5e0!3m2!1ses!2spa!4v1699999999999!5m2!1ses!2spa"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </motion.div>
        </div>
      </div>
    </section>
  )
}
