import { useCounter } from '../../hooks/useCounter'
import { cn } from '../../utils/helpers'
import { useScrollReveal } from '../../hooks/useScrollReveal'

interface AnimatedCounterProps {
  target: number
  duration?: number
  suffix?: string
  prefix?: string
  className?: string
}

export default function AnimatedCounter({ target, duration = 2000, suffix = '', prefix = '', className }: AnimatedCounterProps) {
  const { ref, isVisible } = useScrollReveal({ threshold: 0.5 })
  const count = useCounter(target, duration, isVisible)

  return (
    <span ref={ref} className={cn('font-heading font-bold', className)}>
      {prefix}{count.toLocaleString()}{suffix}
    </span>
  )
}
