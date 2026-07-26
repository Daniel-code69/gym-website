import { motion } from 'framer-motion'
import { fadeInUp } from '../../utils/animations'
import { cn } from '../../utils/helpers'

interface ScrollRevealProps {
  children: React.ReactNode
  className?: string
  variants?: typeof fadeInUp
  delay?: number
}

export default function ScrollReveal({ children, className, variants = fadeInUp, delay = 0 }: ScrollRevealProps) {
  return (
    <motion.div
      variants={variants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-30px' }}
      transition={{ delay }}
      className={cn(className)}
    >
      {children}
    </motion.div>
  )
}
