import { motion } from 'framer-motion'
import { FaMicroscope, FaAward, FaHeart, FaClock } from 'react-icons/fa'

const items = [
  { icon: FaMicroscope, label: 'Tecnología Diagnóstica Avanzada' },
  { icon: FaAward, label: 'Especialistas Certificados' },
  { icon: FaHeart, label: 'Atención con Empatía' },
  { icon: FaClock, label: 'Emergencias Disponibles' },
]

export default function TrustBar() {
  return (
    <section className="bg-[#0D2B45] border-y border-[#6B9E8C]/20">
      <div className="max-w-7xl mx-auto px-6 py-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {items.map((item, i) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="flex items-center gap-3"
            >
              <item.icon className="text-[#6B9E8C] text-lg shrink-0" />
              <span className="font-heading text-white/70 text-xs tracking-wide uppercase font-light leading-snug">
                {item.label}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
