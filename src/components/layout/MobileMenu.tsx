import { motion } from 'framer-motion'
import { navLinks } from '../../data/navigation'
import Button from '../ui/Button'

interface MobileMenuProps {
  onClose: () => void
}

export default function MobileMenu({ onClose }: MobileMenuProps) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      className="fixed inset-0 z-40 lg:hidden"
    >
      <div className="absolute inset-0 bg-[#090909]/95 backdrop-blur-2xl" onClick={onClose} />
      <motion.div
        initial={{ x: '100%' }}
        animate={{ x: 0 }}
        exit={{ x: '100%' }}
        transition={{ type: 'spring', damping: 25, stiffness: 200 }}
        className="absolute right-0 top-0 h-full w-full max-w-sm bg-card border-l border-white/[0.06] p-8 pt-24"
      >
        <nav className="flex flex-col gap-2">
          {navLinks.map((link, i) => (
            <motion.a
              key={link.name}
              href={link.href}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.1 }}
              onClick={onClose}
              className="text-2xl font-heading font-semibold text-white/70 hover:text-white hover:translate-x-2 transition-all duration-300 py-3 px-4 rounded-xl hover:bg-white/5"
            >
              {link.name}
            </motion.a>
          ))}
        </nav>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="mt-8"
        >
          <Button href="#membership" className="w-full" size="lg">
            Join Now
          </Button>
        </motion.div>
      </motion.div>
    </motion.div>
  )
}
