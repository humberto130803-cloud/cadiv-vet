import { motion } from 'framer-motion'
import { siteConfig } from '../siteConfig'
import { FaRibbon } from 'react-icons/fa'

export default function Team() {
  return (
    <section id="equipo" className="bg-[#F8F7F4] py-24 overflow-hidden isolate" style={{ WebkitTransform: 'translateZ(0)' }}>
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Text */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-8 h-px bg-[#6B9E8C]" />
              <span className="font-heading text-[#6B9E8C] text-xs tracking-[0.3em] uppercase font-light">
                Nuestro Equipo
              </span>
            </div>
            <h2
              className="font-heading text-[#0D2B45] font-light leading-tight mb-6"
              style={{ fontSize: 'clamp(2rem, 4vw, 3rem)' }}
            >
              Especialistas a tu
              <br />
              <span className="font-semibold">Servicio</span>
            </h2>
            <p className="font-body text-[#5A5A5A] text-base leading-relaxed mb-8">
              Nuestro equipo está formado por médicos veterinarios especializados con formación avanzada en distintas áreas de la medicina animal. Cada miembro trae un compromiso profundo con la salud y bienestar de tu mascota.
            </p>
            <p className="font-body text-[#5A5A5A] text-sm leading-relaxed text-[#6B9E8C] italic">
              ¿Quieres conocer al equipo completo? Escríbenos y te contamos más sobre nuestros especialistas.
            </p>
          </motion.div>

          {/* Team cards */}
          <div className="space-y-6">
            {siteConfig.team.map((member, i) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, x: 40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className="bg-white rounded-lg overflow-hidden shadow-sm border border-[#EEF0EC] flex"
              >
                <div className="w-28 shrink-0 relative overflow-hidden">
                  <img
                    src="https://images.unsplash.com/photo-1551601651-2a8555f1a136?w=400&q=80"
                    alt={member.name}
                    className="w-full h-full object-cover"
                    style={{ filter: 'grayscale(20%)' }}
                  />
                  <div className="absolute inset-0 bg-[#0D2B45]/20" />
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-2 mb-2">
                    <FaRibbon className="text-[#6B9E8C] text-sm" />
                    <span className="font-heading text-[#6B9E8C] text-xs tracking-widest uppercase font-light">
                      {member.specialty}
                    </span>
                  </div>
                  <h3 className="font-heading text-[#0D2B45] text-xl font-semibold mb-2">{member.name}</h3>
                  <p className="font-body text-[#5A5A5A] text-sm leading-relaxed">{member.description}</p>
                </div>
              </motion.div>
            ))}

            {/* Placeholder for more team members */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="bg-[#0D2B45] rounded-lg p-6 flex items-center gap-4"
            >
              <div className="w-12 h-12 border border-[#6B9E8C]/40 rounded-full flex items-center justify-center shrink-0">
                <span className="text-[#6B9E8C] text-xl font-heading font-light">+</span>
              </div>
              <div>
                <div className="font-heading text-white text-sm font-semibold mb-1">
                  Más especialistas
                </div>
                <div className="font-body text-white/50 text-xs leading-relaxed">
                  Contamos con un equipo multidisciplinario. Consúltanos sobre tu caso específico.
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
