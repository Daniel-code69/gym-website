import { motion } from 'framer-motion'
import { FaDumbbell, FaHeartbeat, FaFire, FaWeight, FaSpa, FaBolt } from 'react-icons/fa'
import SectionTitle from '../ui/SectionTitle'
import GlassCard from '../ui/GlassCard'
import { programs } from '../../data/programs'
import { staggerContainer, staggerItem } from '../../utils/animations'

const iconMap: Record<string, React.ReactNode> = {
  FaDumbbell: <FaDumbbell />,
  FaHeartbeat: <FaHeartbeat />,
  FaFire: <FaFire />,
  FaWeight: <FaWeight />,
  FaSpa: <FaSpa />,
  FaBolt: <FaBolt />,
}

export default function WorkoutPrograms() {
  return (
    <section id="programs" className="relative py-24 md:py-32 overflow-hidden">
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-primary/5 rounded-full blur-[100px]" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          subtitle="Programs"
          title="Train Your Way"
          description="Diverse programs designed for every fitness level and goal."
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {programs.map((program) => (
            <motion.div key={program.id} variants={staggerItem}>
              <GlassCard className="overflow-hidden group h-full">
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={program.image}
                    alt={program.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#090909] via-transparent to-transparent" />
                  <div
                    className="absolute top-4 left-4 w-12 h-12 rounded-xl flex items-center justify-center text-white text-xl"
                    style={{ background: program.color }}
                  >
                    {iconMap[program.icon]}
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="font-heading text-xl font-semibold mb-2">{program.name}</h3>
                  <p className="text-white/50 text-sm leading-relaxed mb-4">{program.description}</p>
                  <div className="flex items-center gap-4 text-xs text-white/40">
                    <span className="flex items-center gap-1">
                      <FaFire className="text-primary" />
                      {program.duration}
                    </span>
                    <span className="flex items-center gap-1">
                      <FaBolt className="text-accent" />
                      {program.intensity}
                    </span>
                  </div>
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
