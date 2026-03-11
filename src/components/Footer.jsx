import { FaWhatsapp, FaPhone, FaMapMarkerAlt, FaHeart } from 'react-icons/fa'
import { siteConfig } from '../siteConfig'

export default function Footer() {
  return (
    <footer className="bg-[#071828] border-t border-[#6B9E8C]/20">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-full overflow-hidden border border-[#6B9E8C]/40">
                <img src="/logo.jpg" alt="CADIV" className="w-full h-full object-cover" />
              </div>
              <div>
                <div className="font-heading text-white font-semibold tracking-widest text-sm uppercase">CADIV</div>
                <div className="font-body text-white/40 text-xs">Diagnóstico Integral Veterinario</div>
              </div>
            </div>
            <p className="font-body text-white/50 text-sm leading-relaxed">
              Clínica de referencia especializada en diagnóstico y tratamiento avanzado para animales de compañía en Ciudad de Panamá.
            </p>
          </div>

          {/* Links */}
          <div>
            <div className="font-heading text-white text-xs tracking-widest uppercase mb-6 font-semibold">Navegación</div>
            <ul className="space-y-3">
              {[
                { label: 'Inicio', href: '#inicio' },
                { label: 'Servicios', href: '#servicios' },
                { label: 'Nuestro Equipo', href: '#equipo' },
                { label: 'Ubicación', href: '#ubicacion' },
                { label: 'Preguntas Frecuentes', href: '#faq' },
              ].map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="font-body text-white/50 text-sm hover:text-[#6B9E8C] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <div className="font-heading text-white text-xs tracking-widest uppercase mb-6 font-semibold">Contacto</div>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <FaMapMarkerAlt className="text-[#6B9E8C] text-sm mt-0.5 shrink-0" />
                <span className="font-body text-white/50 text-sm leading-relaxed">{siteConfig.address}</span>
              </li>
              <li className="flex items-center gap-3">
                <FaPhone className="text-[#6B9E8C] text-sm shrink-0" />
                <a
                  href={`tel:${siteConfig.phone}`}
                  className="font-body text-white/50 text-sm hover:text-[#6B9E8C] transition-colors"
                >
                  {siteConfig.phone}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <FaWhatsapp className="text-[#6B9E8C] text-sm shrink-0" />
                <a
                  href={siteConfig.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-body text-white/50 text-sm hover:text-[#6B9E8C] transition-colors"
                >
                  {siteConfig.whatsappRaw}
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="font-body text-white/30 text-xs text-center">
            © {new Date().getFullYear()} CADIV — Clínica de Diagnóstico Integral Veterinario. Todos los derechos reservados.
          </div>
          <div className="font-body text-white/30 text-xs flex items-center gap-1.5">
            Desarrollado con <FaHeart className="text-[#6B9E8C] text-xs" /> por{' '}
            <a
              href="https://axiomsais.org"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#6B9E8C] hover:text-[#8FBFAF] transition-colors"
            >
              Axiom Software & AI Solutions
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
