import { useState, useMemo } from 'react'
import { motion } from 'framer-motion'
import { FaClock, FaUser, FaUsers, FaCalendarAlt } from 'react-icons/fa'
import SectionTitle from '../ui/SectionTitle'
import { weeklyClasses, classCategories } from '../../data/classes'
import { staggerContainer, staggerItem } from '../../utils/animations'
import { cn } from '../../utils/helpers'

const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']

export default function ClassSchedule() {
  const [activeDay, setActiveDay] = useState('Monday')
  const [activeCategory, setActiveCategory] = useState('All')

  const filteredClasses = useMemo(() => {
    return weeklyClasses.filter(
      (c) => c.day === activeDay && (activeCategory === 'All' || c.category === activeCategory)
    )
  }, [activeDay, activeCategory])

  return (
    <section className="relative py-24 md:py-32 overflow-hidden">
      <div className="absolute top-0 left-0 w-96 h-96 bg-accent/5 rounded-full blur-[100px]" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          subtitle="Class Schedule"
          title="Plan Your Week"
          description="Find the perfect class for every day of the week."
        />

        <div className="flex flex-wrap gap-2 mb-8">
          {days.map((day) => (
            <button
              key={day}
              onClick={() => setActiveDay(day)}
              className={cn(
                'px-5 py-2.5 rounded-xl text-sm font-medium transition-all duration-300',
                activeDay === day
                  ? 'bg-primary text-white shadow-glow'
                  : 'bg-white/5 text-white/50 hover:bg-white/10 hover:text-white'
              )}
            >
              {day.slice(0, 3)}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap gap-2 mb-10">
          {classCategories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={cn(
                'px-4 py-1.5 rounded-full text-xs font-medium transition-all duration-300 border',
                activeCategory === category
                  ? 'border-primary text-primary bg-primary/10'
                  : 'border-white/10 text-white/40 hover:border-white/30 hover:text-white/70'
              )}
            >
              {category}
            </button>
          ))}
        </div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          key={`${activeDay}-${activeCategory}`}
          className="grid gap-4"
        >
          {filteredClasses.length === 0 ? (
            <div className="text-center py-16 text-white/30">
              <FaCalendarAlt className="text-4xl mx-auto mb-4" />
              <p>No classes found for this selection.</p>
            </div>
          ) : (
            filteredClasses.map((cls) => (
              <motion.div
                key={cls.id}
                variants={staggerItem}
                className="glass-card p-5 flex items-center gap-5 hover:border-white/10 transition-all duration-300"
              >
                <div className="w-16 h-16 rounded-xl overflow-hidden shrink-0 hidden sm:block">
                  <img src={cls.image} alt={cls.name} className="w-full h-full object-cover" />
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="font-heading font-semibold">{cls.name}</h4>
                  <div className="flex flex-wrap items-center gap-4 mt-1 text-xs text-white/40">
                    <span className="flex items-center gap-1">
                      <FaClock className="text-primary" />
                      {cls.time} • {cls.duration}
                    </span>
                    <span className="flex items-center gap-1">
                      <FaUser className="text-primary" />
                      {cls.trainer}
                    </span>
                    <span className="flex items-center gap-1">
                      <FaUsers className="text-primary" />
                      {cls.spots} spots left
                    </span>
                  </div>
                </div>
                <span className="text-xs px-3 py-1 rounded-full bg-primary/10 text-primary font-medium shrink-0">
                  {cls.category}
                </span>
              </motion.div>
            ))
          )}
        </motion.div>
      </div>
    </section>
  )
}
