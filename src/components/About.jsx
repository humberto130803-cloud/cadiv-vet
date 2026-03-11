import { motion } from 'framer-motion'
import { FaCheckCircle } from 'react-icons/fa'

const highlights = [
  'Diagnóstico integral con tecnología de última generación',
  'Equipo de especialistas en múltiples áreas veterinarias',
  'Cirugías complejas con protocolos de seguridad rigurosos',
  'Atención personalizada y seguimiento continuo',
]

export default function About() {
  return (
    <section className="bg-[#F8F7F4] py-24 overflow-hidden isolate" style={{ WebkitTransform: 'translateZ(0)' }}>
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Image side */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            <div className="relative overflow-hidden rounded-lg">
              <img
                src="https://images.unsplash.com/photo-1612531386530-97286d97c2d2?w=1200&q=80"
                alt="Veterinaria examinando mascota"
                className="w-full h-[500px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0D2B45]/30 to-transparent" />
            </div>
            {/* Floating card */}
            <div className="absolute -bottom-6 -right-6 bg-[#0D2B45] text-white p-6 rounded-lg max-w-xs shadow-2xl">
              <div className="font-heading text-3xl font-semibold text-[#8FBFAF] mb-1">CADIV</div>
              <div className="font-body text-white/70 text-sm leading-relaxed">
                Clínica de Diagnóstico Integral Veterinario — Su primer punto de referencia especializada en Panamá.
              </div>
            </div>
          </motion.div>

          {/* Text side */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-8 h-px bg-[#6B9E8C]" />
              <span className="font-heading text-[#6B9E8C] text-xs tracking-[0.3em] uppercase font-light">
                Sobre Nosotros
              </span>
            </div>

            <h2
              className="font-heading text-[#0D2B45] font-light leading-tight mb-6"
              style={{ fontSize: 'clamp(2rem, 4vw, 3rem)' }}
            >
              Medicina Veterinaria de
              <br />
              <span className="font-semibold">Alta Especialidad</span>
            </h2>

            <p className="font-body text-[#5A5A5A] text-base leading-relaxed mb-6">
              En CADIV somos una clínica de referencia especializada en diagnóstico integral y
              tratamiento avanzado para animales de compañía. No somos una veterinaria ordinaria —
              somos su mejor aliado cuando tu mascota necesita atención especializada.
            </p>

            <p className="font-body text-[#5A5A5A] text-base leading-relaxed mb-10">
              Contamos con equipamiento diagnóstico de vanguardia y un equipo de médicos veterinarios
              especializados en distintas áreas para garantizar un diagnóstico preciso y un
              tratamiento efectivo.
            </p>

            <ul className="space-y-3">
              {highlights.map((item, i) => (
                <motion.li
                  key={item}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  className="flex items-start gap-3"
                >
                  <FaCheckCircle className="text-[#6B9E8C] mt-0.5 shrink-0" />
                  <span className="font-body text-[#2C2C2C] text-sm leading-relaxed">{item}</span>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
