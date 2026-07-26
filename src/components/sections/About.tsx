import { motion } from 'framer-motion'
import { FaCheckCircle, FaQuoteLeft } from 'react-icons/fa'
import SectionTitle from '../ui/SectionTitle'
import ScrollReveal from '../ui/ScrollReveal'
import AnimatedCounter from '../ui/AnimatedCounter'
import { aboutStats } from '../../data/stats'
import { staggerContainer, staggerItem } from '../../utils/animations'

export default function About() {
  return (
    <section id="about" className="relative py-24 md:py-32 overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-[100px]" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          subtitle="About Us"
          title="More Than Just a Gym"
          description="We're a community dedicated to transforming lives through fitness, nutrition, and unwavering support."
        />

        <div className="grid lg:grid-cols-2 gap-16 items-center mt-16">
          <ScrollReveal className="relative">
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1571902943202-507ec2618e8f?w=600&q=85"
                alt="Our gym"
                className="w-full rounded-2xl"
              />
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-t from-[#090909] via-transparent to-transparent" />
              
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 }}
                className="absolute -bottom-6 -left-6 glass-card p-6 max-w-[220px]"
              >
                <FaQuoteLeft className="text-primary text-2xl mb-3" />
                <p className="text-sm text-white/70 leading-relaxed mb-3">
                  "The best investment you can make is in yourself."
                </p>
                <p className="text-xs text-white/40">— Alexander Volkov, Founder</p>
              </motion.div>
            </div>
          </ScrollReveal>

          <div className="space-y-8">
            <ScrollReveal>
              <div className="glass-card p-8">
                <h3 className="font-heading text-2xl font-bold mb-4">Our Mission</h3>
                <p className="text-white/50 leading-relaxed">
                  To empower individuals to achieve their peak physical and mental potential 
                  through world-class training, cutting-edge equipment, and a supportive community 
                  that celebrates every victory, no matter how small.
                </p>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={0.1}>
              <div className="glass-card p-8">
                <h3 className="font-heading text-2xl font-bold mb-4">Our Vision</h3>
                <p className="text-white/50 leading-relaxed">
                  To redefine the fitness experience by creating a space where luxury meets 
                  functionality, where every member feels valued, and where transformation 
                  is not just physical but holistic.
                </p>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={0.2}>
              <div className="grid grid-cols-2 gap-4">
                {aboutStats.map((stat) => (
                  <div key={stat.label} className="glass-card p-6 text-center">
                    <div className="font-heading text-3xl md:text-4xl font-bold text-primary mb-1">
                      <AnimatedCounter target={stat.value} suffix={stat.suffix} />
                    </div>
                    <div className="text-white/40 text-xs font-medium tracking-wide">{stat.label}</div>
                  </div>
                ))}
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  )
}
