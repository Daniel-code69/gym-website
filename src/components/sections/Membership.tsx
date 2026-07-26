import { useState } from 'react'
import { motion } from 'framer-motion'
import { FaCheck, FaTimes } from 'react-icons/fa'
import SectionTitle from '../ui/SectionTitle'
import Button from '../ui/Button'
import { membershipPlans, MembershipPlan } from '../../data/memberships'
import { staggerContainer, staggerItem } from '../../utils/animations'

export default function Membership() {
  const [isYearly, setIsYearly] = useState(false)

  return (
    <section id="membership" className="relative py-24 md:py-32 overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/3 rounded-full blur-[150px]" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          subtitle="Membership"
          title="Choose Your Plan"
          description="Flexible plans designed to fit your lifestyle and fitness goals."
        />

        <div className="flex items-center justify-center gap-4 mb-16">
          <span className={`text-sm font-medium transition-colors duration-300 ${!isYearly ? 'text-white' : 'text-white/40'}`}>Monthly</span>
          <button
            onClick={() => setIsYearly(!isYearly)}
            className={`relative w-16 h-8 rounded-full transition-colors duration-300 ${isYearly ? 'bg-primary' : 'bg-white/20'}`}
          >
            <motion.div
              animate={{ x: isYearly ? 32 : 4 }}
              transition={{ type: 'spring', stiffness: 500, damping: 30 }}
              className="w-6 h-6 bg-white rounded-full absolute top-1 shadow-lg"
            />
          </button>
          <span className={`text-sm font-medium transition-colors duration-300 ${isYearly ? 'text-white' : 'text-white/40'}`}>
            Yearly <span className="text-primary text-xs">Save 15%</span>
          </span>
        </div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto"
        >
          {membershipPlans.map((plan: MembershipPlan) => (
            <motion.div
              key={plan.id}
              variants={staggerItem}
              className="relative"
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 z-10">
                  <span className="bg-primary text-white text-xs font-semibold px-4 py-1.5 rounded-full">
                    Most Popular
                  </span>
                </div>
              )}
              
              <div className={`glass-card p-8 h-full flex flex-col ${plan.popular ? 'border-primary/30 shadow-glow' : ''}`}>
                <div className="mb-8">
                  <h3 className="font-heading text-2xl font-bold mb-2">{plan.name}</h3>
                  <p className="text-white/40 text-sm mb-6">{plan.description}</p>
                  <div className="flex items-baseline gap-1">
                    <span className="font-heading text-5xl font-bold">
                      ${isYearly ? plan.yearlyPrice : plan.price}
                    </span>
                    <span className="text-white/40 text-sm">/{isYearly ? 'yr' : 'mo'}</span>
                  </div>
                </div>

                <ul className="space-y-4 mb-8 flex-1">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-3 text-sm">
                      <FaCheck className="text-primary mt-0.5 shrink-0" />
                      <span className="text-white/70">{feature}</span>
                    </li>
                  ))}
                  {plan.excludedFeatures?.map((feature) => (
                    <li key={feature} className="flex items-start gap-3 text-sm">
                      <FaTimes className="text-white/20 mt-0.5 shrink-0" />
                      <span className="text-white/20">{feature}</span>
                    </li>
                  ))}
                </ul>

                <Button href="#contact" variant={plan.popular ? 'primary' : 'secondary'} className="w-full">
                  Get Started
                </Button>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
