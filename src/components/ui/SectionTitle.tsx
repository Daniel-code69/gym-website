import { motion } from 'framer-motion'
import { cn } from '../../utils/helpers'
import { fadeInUp } from '../../utils/animations'

interface SectionTitleProps {
  subtitle?: string
  title: string
  description?: string
  light?: boolean
  align?: 'left' | 'center'
  className?: string
}

export default function SectionTitle({ subtitle, title, description, light, align = 'center', className }: SectionTitleProps) {
  return (
    <motion.div
      variants={fadeInUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-50px' }}
      className={cn(
        'max-w-3xl mb-16',
        align === 'center' && 'mx-auto text-center',
        align === 'left' && 'text-left',
        className
      )}
    >
      {subtitle && (
        <span className="font-display text-primary uppercase tracking-[0.2em] text-sm font-medium mb-4 block">
          {subtitle}
        </span>
      )}
      <h2 className={cn(
        'font-heading text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight',
        light ? 'text-dark' : 'text-white'
      )}>
        {title}
      </h2>
      {description && (
        <p className={cn(
          'mt-6 text-lg leading-relaxed max-w-2xl',
          align === 'center' && 'mx-auto',
          light ? 'text-dark/70' : 'text-white/60'
        )}>
          {description}
        </p>
      )}
    </motion.div>
  )
}
