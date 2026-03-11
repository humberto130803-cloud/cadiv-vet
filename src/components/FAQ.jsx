import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { siteConfig } from '../siteConfig'

export default function FAQ() {
  const [open, setOpen] = useState(null)

  return (
    <section id="faq" className="bg-[#F8F7F4] py-24">
      <div className="max-w-4xl mx-auto px-6">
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
              Preguntas frecuentes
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
            ¿Tienes <span className="font-semibold">preguntas?</span>
          </motion.h2>
        </div>

        <div className="space-y-2">
          {siteConfig.faqs.map((faq, i) => (
            <motion.div
              key={faq.q}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              className="border border-[#EEF0EC] rounded-lg overflow-hidden bg-white"
            >
              <button
                className="w-full flex items-center justify-between p-6 text-left"
                onClick={() => setOpen(open === i ? null : i)}
              >
                <span className="font-heading text-[#0D2B45] font-semibold text-sm tracking-wide pr-4">
                  {faq.q}
                </span>
                <span
                  className={`text-[#6B9E8C] text-xl font-light shrink-0 transition-transform duration-300 ${
                    open === i ? 'rotate-45' : ''
                  }`}
                >
                  +
                </span>
              </button>
              <AnimatePresence>
                {open === i && (
                  <motion.div
                    initial={{ height: 0 }}
                    animate={{ height: 'auto' }}
                    exit={{ height: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <div className="px-6 pb-6 font-body text-[#5A5A5A] text-sm leading-relaxed border-t border-[#EEF0EC] pt-4">
                      {faq.a}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
