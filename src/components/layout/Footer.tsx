import { FaDumbbell, FaInstagram, FaTwitter, FaYoutube, FaLinkedinIn, FaMapMarkerAlt, FaPhone, FaEnvelope, FaArrowRight } from 'react-icons/fa'
import { motion } from 'framer-motion'
import { navLinks } from '../../data/navigation'

const footerLinks = {
  Programs: ['Strength Training', 'Cardio', 'CrossFit', 'HIIT', 'Yoga', 'Weight Loss'],
  Support: ['FAQ', 'Contact', 'Privacy Policy', 'Terms of Service', 'Cookie Policy'],
}

export default function Footer() {
  return (
    <footer className="relative bg-[#060606] border-t border-white/[0.05] overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 lg:gap-8 mb-16">
          <div className="lg:col-span-2">
            <a href="#" className="flex items-center gap-3 group mb-6">
              <div className="w-12 h-12 rounded-xl bg-btn-gradient flex items-center justify-center group-hover:shadow-glow transition-all duration-500">
                <FaDumbbell className="text-white text-xl" />
              </div>
              <span className="font-heading text-2xl font-bold tracking-tight">
                IRON<span className="text-primary">FORGE</span>
              </span>
            </a>
            <p className="text-white/40 text-sm leading-relaxed max-w-md mb-8">
              Premium fitness studio dedicated to transforming lives through world-class training, 
              state-of-the-art equipment, and an unparalleled community experience.
            </p>
            <div className="flex gap-3">
              {[FaInstagram, FaTwitter, FaYoutube, FaLinkedinIn].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="w-10 h-10 rounded-xl bg-white/[0.03] border border-white/[0.06] flex items-center justify-center text-white/40 hover:text-white hover:bg-white/[0.06] hover:border-primary/30 transition-all duration-300"
                >
                  <Icon />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-heading font-semibold text-white mb-6">Quick Links</h4>
            <ul className="space-y-3">
              {navLinks.map((link) => (
                <li key={link.name}>
                  <a href={link.href} className="text-white/40 hover:text-white text-sm transition-colors duration-300">
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-heading font-semibold text-white mb-6">Programs</h4>
            <ul className="space-y-3">
              {footerLinks.Programs.map((program) => (
                <li key={program}>
                  <a href="#" className="text-white/40 hover:text-white text-sm transition-colors duration-300">
                    {program}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-heading font-semibold text-white mb-6">Contact</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-white/40 text-sm">
                <FaMapMarkerAlt className="mt-0.5 shrink-0 text-primary" />
                123 Fitness Avenue, Suite 100, New York, NY 10001
              </li>
              <li className="flex items-center gap-3 text-white/40 text-sm">
                <FaPhone className="shrink-0 text-primary" />
                +1 (555) 123-4567
              </li>
              <li className="flex items-center gap-3 text-white/40 text-sm">
                <FaEnvelope className="shrink-0 text-primary" />
                info@ironforge.com
              </li>
            </ul>
          </div>
        </div>

        <div className="relative py-8 border-t border-white/[0.05]">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-white/30 text-sm">
              &copy; {new Date().getFullYear()} IronForge Fitness. All rights reserved.
            </p>
            <div className="flex items-center gap-6">
              <a href="#" className="text-white/30 hover:text-white text-xs transition-colors">Privacy Policy</a>
              <a href="#" className="text-white/30 hover:text-white text-xs transition-colors">Terms of Service</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
