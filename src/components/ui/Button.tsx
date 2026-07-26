import { forwardRef, ButtonHTMLAttributes, AnchorHTMLAttributes } from 'react'
import { motion } from 'framer-motion'
import { cn } from '../../utils/helpers'

interface ButtonBaseProps {
  variant?: 'primary' | 'secondary' | 'ghost'
  size?: 'sm' | 'md' | 'lg'
  className?: string
  children: React.ReactNode
}

type ButtonAsButton = ButtonBaseProps & ButtonHTMLAttributes<HTMLButtonElement> & { href?: undefined }
type ButtonAsLink = ButtonBaseProps & AnchorHTMLAttributes<HTMLAnchorElement> & { href: string }

type ButtonProps = ButtonAsButton | ButtonAsLink

const Button = forwardRef<HTMLButtonElement | HTMLAnchorElement, ButtonProps>(
  ({ variant = 'primary', size = 'md', className, children, href, ...props }, ref) => {
    const baseStyles = 'relative inline-flex items-center justify-center font-semibold rounded-full transition-all duration-500 overflow-hidden group'

    const sizeStyles = {
      sm: 'px-6 py-2.5 text-sm',
      md: 'px-8 py-3.5 text-base',
      lg: 'px-10 py-4 text-lg',
    }

    const variantStyles = {
      primary: 'text-white bg-btn-gradient hover:shadow-glow hover:-translate-y-0.5',
      secondary: 'text-white border border-white/20 hover:border-white/40 hover:bg-white/5 hover:-translate-y-0.5',
      ghost: 'text-white/70 hover:text-white hover:bg-white/5',
    }

    const classes = cn(baseStyles, sizeStyles[size], variantStyles[variant], className)

    const MotionComponent = href ? 'a' : motion.button

    const motionProps = !href
      ? {
          whileHover: { scale: 1.02 },
          whileTap: { scale: 0.98 },
        }
      : {}

    return (
      <MotionComponent
        ref={ref as any}
        className={classes}
        href={href}
        {...motionProps}
        {...(props as any)}
      >
        {variant === 'primary' && (
          <span className="absolute inset-0 bg-btn-gradient-hover opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-full" />
        )}
        <span className="relative z-10 flex items-center gap-2">{children}</span>
      </MotionComponent>
    )
  }
)

Button.displayName = 'Button'
export default Button
