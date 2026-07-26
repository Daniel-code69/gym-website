import { useState } from 'react'
import { motion } from 'framer-motion'
import { FaWeight, FaRulerVertical, FaCalculator } from 'react-icons/fa'
import SectionTitle from '../ui/SectionTitle'
import GlassCard from '../ui/GlassCard'
import { getBMIStatus } from '../../utils/helpers'

export default function BMICalculator() {
  const [height, setHeight] = useState('')
  const [weight, setWeight] = useState('')
  const [bmi, setBmi] = useState<number | null>(null)

  const calculateBMI = () => {
    const h = parseFloat(height)
    const w = parseFloat(weight)
    if (h > 0 && w > 0) {
      const bmiValue = w / ((h / 100) * (h / 100))
      setBmi(Math.round(bmiValue * 10) / 10)
    }
  }

  const status = bmi !== null ? getBMIStatus(bmi) : null

  return (
    <section className="relative py-24 md:py-32 overflow-hidden">
      <div className="absolute top-1/2 right-0 w-80 h-80 bg-primary/5 rounded-full blur-[100px]" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          subtitle="BMI Calculator"
          title="Know Your Numbers"
          description="Calculate your Body Mass Index and get personalized insights."
        />

        <div className="max-w-4xl mx-auto">
          <GlassCard className="p-8 md:p-12">
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div className="space-y-6">
                <div>
                  <label className="flex items-center gap-2 text-sm font-medium text-white/70 mb-2">
                    <FaRulerVertical className="text-primary" />
                    Height (cm)
                  </label>
                  <input
                    type="number"
                    value={height}
                    onChange={(e) => setHeight(e.target.value)}
                    placeholder="e.g. 175"
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/20 focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/30 transition-all duration-300"
                  />
                </div>
                <div>
                  <label className="flex items-center gap-2 text-sm font-medium text-white/70 mb-2">
                    <FaWeight className="text-primary" />
                    Weight (kg)
                  </label>
                  <input
                    type="number"
                    value={weight}
                    onChange={(e) => setWeight(e.target.value)}
                    placeholder="e.g. 70"
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/20 focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/30 transition-all duration-300"
                  />
                </div>
                <button
                  onClick={calculateBMI}
                  className="w-full px-6 py-3 bg-btn-gradient text-white font-semibold rounded-xl hover:shadow-glow transition-all duration-500 flex items-center justify-center gap-2"
                >
                  <FaCalculator />
                  Calculate BMI
                </button>
              </div>

              <div className="flex flex-col items-center justify-center p-8">
                {bmi !== null && status ? (
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: 'spring', stiffness: 200, damping: 15 }}
                    className="text-center"
                  >
                    <div
                      className="w-32 h-32 rounded-full flex items-center justify-center mb-6 mx-auto"
                      style={{ background: `radial-gradient(circle, ${status.color}33 0%, transparent 70%)` }}
                    >
                      <span className="font-heading text-5xl font-bold" style={{ color: status.color }}>
                        {bmi}
                      </span>
                    </div>
                    <span
                      className="inline-block px-4 py-1.5 rounded-full text-sm font-semibold mb-3"
                      style={{ background: `${status.color}20`, color: status.color }}
                    >
                      {status.label}
                    </span>
                    <p className="text-white/50 text-sm leading-relaxed">{status.description}</p>
                  </motion.div>
                ) : (
                  <div className="text-center text-white/20">
                    <FaCalculator className="text-6xl mx-auto mb-4" />
                    <p className="text-sm">Enter your details<br />and calculate your BMI</p>
                  </div>
                )}
              </div>
            </div>
          </GlassCard>
        </div>
      </div>
    </section>
  )
}
