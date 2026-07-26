import { motion } from 'framer-motion'
import { FaArrowDown, FaPlay } from 'react-icons/fa'
import Button from '../ui/Button'
import AnimatedCounter from '../ui/AnimatedCounter'
import { heroStats } from '../../data/stats'
import { staggerContainer, fadeInUp } from '../../utils/animations'

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden">
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=1920&q=85"
          alt="Gym background"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#090909] via-[#090909]/95 to-[#090909]/80" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#090909] via-transparent to-[#090909]/30" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full pt-32 pb-20">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="max-w-4xl"
        >
          <motion.span variants={fadeInUp} className="font-display text-primary uppercase tracking-[0.2em] text-sm font-medium mb-6 block">
            Premium Fitness Studio
          </motion.span>
          
          <motion.h1 variants={fadeInUp} className="font-heading text-6xl md:text-7xl lg:text-8xl xl:text-9xl font-bold tracking-tight leading-[0.9] mb-8">
            FORGE YOUR
            <br />
            <span className="gradient-text">BEST SELF</span>
          </motion.h1>

          <motion.p variants={fadeInUp} className="text-lg md:text-xl text-white/50 max-w-xl leading-relaxed mb-10">
            Experience world-class training, premium equipment, and a community 
            that pushes you beyond your limits. Your transformation starts here.
          </motion.p>

          <motion.div variants={fadeInUp} className="flex flex-wrap gap-4 mb-20">
            <Button href="#membership" size="lg">
              Join Now
              <FaPlay className="text-sm" />
            </Button>
            <Button href="#programs" variant="secondary" size="lg">
              Explore Programs
            </Button>
          </motion.div>

          <motion.div variants={fadeInUp} className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
            {heroStats.map((stat) => (
              <div key={stat.label}>
                <div className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-1">
                  <AnimatedCounter target={stat.value} suffix={stat.suffix} />
                </div>
                <div className="text-white/40 text-sm font-medium tracking-wide">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="flex flex-col items-center gap-2 text-white/30"
        >
          <span className="text-xs tracking-widest uppercase">Scroll</span>
          <FaArrowDown className="text-sm" />
        </motion.div>
      </motion.div>
    </section>
  )
}
