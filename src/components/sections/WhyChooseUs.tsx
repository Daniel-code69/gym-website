import { motion } from 'framer-motion'
import { FaCogs, FaUserTie, FaCalendarCheck, FaSpa, FaAppleAlt, FaUsers } from 'react-icons/fa'
import SectionTitle from '../ui/SectionTitle'
import GlassCard from '../ui/GlassCard'
import { staggerContainer, staggerItem } from '../../utils/animations'
import { features, Feature } from '../../data/features'

const iconMap: Record<string, React.ReactNode> = {
  FaCogs: <FaCogs />,
  FaUserTie: <FaUserTie />,
  FaCalendarCheck: <FaCalendarCheck />,
  FaSpa: <FaSpa />,
  FaAppleAlt: <FaAppleAlt />,
  FaUsers: <FaUsers />,
}

export default function WhyChooseUs() {
  return (
    <section className="relative py-24 md:py-32 overflow-hidden">
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-accent/5 rounded-full blur-[100px]" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          subtitle="Why Choose Us"
          title="The Ultimate Fitness Experience"
          description="Everything you need to achieve your goals, all under one roof."
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {features.map((feature: Feature) => (
            <motion.div key={feature.id} variants={staggerItem}>
              <GlassCard className="p-8 h-full">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-primary/20 to-accent/10 flex items-center justify-center text-primary text-2xl mb-6 group-hover:scale-110 transition-transform duration-500">
                  {iconMap[feature.icon]}
                </div>
                <h3 className="font-heading text-xl font-semibold mb-3">{feature.title}</h3>
                <p className="text-white/50 text-sm leading-relaxed">{feature.description}</p>
              </GlassCard>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
