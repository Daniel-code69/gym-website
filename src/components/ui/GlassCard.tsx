import { motion } from 'framer-motion'
import { cn } from '../../utils/helpers'

interface GlassCardProps {
  children: React.ReactNode
  className?: string
  hover?: boolean
  onClick?: () => void
}

export default function GlassCard({ children, className, hover = true, onClick }: GlassCardProps) {
  return (
    <motion.div
      className={cn(
        'bg-white/[0.03] backdrop-blur-2xl rounded-2xl border border-white/[0.06] shadow-glass',
        hover && 'hover:border-white/10 transition-all duration-500 cursor-pointer',
        className
      )}
      whileHover={hover ? { y: -5, transition: { duration: 0.3 } } : undefined}
      onClick={onClick}
    >
      {children}
    </motion.div>
  )
}
