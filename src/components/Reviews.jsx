import { motion } from 'framer-motion'
import { FaStar } from 'react-icons/fa'
import { siteConfig } from '../siteConfig'

export default function Reviews() {
  return (
    <section className="bg-[#F8F7F4] py-24">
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
              Testimonios
            </span>
            <div className="w-8 h-px bg-[#6B9E8C]" />
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="font-heading text-[#0D2B45] font-light"
            style={{ fontSize: 'clamp(2rem, 4vw, 3rem)' }}
          >
            Lo que dicen <span className="font-semibold">nuestros clientes</span>
          </motion.h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {siteConfig.reviews.map((review, i) => (
            <motion.div
              key={review.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="bg-white p-8 rounded-lg border border-[#EEF0EC] shadow-sm"
            >
              <div className="flex gap-1 mb-4">
                {Array.from({ length: review.stars }).map((_, j) => (
                  <FaStar key={j} className="text-[#6B9E8C] text-sm" />
                ))}
              </div>
              <p className="font-body text-[#5A5A5A] text-sm leading-relaxed mb-6 italic">
                "{review.text}"
              </p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-[#0D2B45] rounded-full flex items-center justify-center">
                  <span className="font-heading text-white text-sm font-semibold">
                    {review.name.charAt(0)}
                  </span>
                </div>
                <div>
                  <div className="font-heading text-[#0D2B45] text-sm font-semibold">{review.name}</div>
                  <div className="font-body text-[#5A5A5A] text-xs">Cliente verificado</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
