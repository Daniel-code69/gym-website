import { useState } from 'react'
import { motion } from 'framer-motion'
import { FaMapMarkerAlt, FaPhone, FaEnvelope, FaClock, FaPaperPlane, FaSpinner } from 'react-icons/fa'
import SectionTitle from '../ui/SectionTitle'
import GlassCard from '../ui/GlassCard'
import ScrollReveal from '../ui/ScrollReveal'
import { cn } from '../../utils/helpers'
import { validateEmail } from '../../utils/helpers'

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', message: '' })
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }))
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    const newErrors: Record<string, string> = {}

    if (!formData.name.trim()) newErrors.name = 'Name is required'
    if (!formData.email.trim()) newErrors.email = 'Email is required'
    else if (!validateEmail(formData.email)) newErrors.email = 'Invalid email address'
    if (!formData.message.trim()) newErrors.message = 'Message is required'

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors)
      return
    }

    setIsSubmitting(true)
    await new Promise((resolve) => setTimeout(resolve, 1500))
    setIsSubmitting(false)
    setSubmitted(true)
    setFormData({ name: '', email: '', phone: '', message: '' })

    setTimeout(() => setSubmitted(false), 5000)
  }

  const contactInfo = [
    { icon: FaMapMarkerAlt, title: 'Visit Us', content: '123 Fitness Avenue, Suite 100\nNew York, NY 10001' },
    { icon: FaPhone, title: 'Call Us', content: '+1 (555) 123-4567' },
    { icon: FaEnvelope, title: 'Email Us', content: 'info@ironforge.com' },
    { icon: FaClock, title: 'Open Hours', content: 'Mon-Fri: 5am - 11pm\nSat-Sun: 7am - 9pm' },
  ]

  return (
    <section id="contact" className="relative py-24 md:py-32 overflow-hidden">
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-accent/5 rounded-full blur-[100px]" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          subtitle="Contact"
          title="Get In Touch"
          description="Ready to start your journey? Reach out to us today."
        />

        <div className="grid lg:grid-cols-5 gap-8">
          <div className="lg:col-span-3">
            <GlassCard className="p-8 md:p-10">
              {submitted ? (
                <motion.div
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className="text-center py-12"
                >
                  <div className="w-20 h-20 rounded-full bg-green-500/20 flex items-center justify-center mx-auto mb-6">
                    <FaPaperPlane className="text-green-500 text-2xl" />
                  </div>
                  <h3 className="font-heading text-2xl font-bold mb-2">Message Sent!</h3>
                  <p className="text-white/50">We'll get back to you within 24 hours.</p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Your Name"
                        className={cn(
                          'w-full px-4 py-3.5 bg-white/5 border rounded-xl text-white placeholder-white/20 focus:outline-none focus:ring-1 transition-all duration-300',
                          errors.name ? 'border-red-500/50 focus:border-red-500 focus:ring-red-500/30' : 'border-white/10 focus:border-primary/50 focus:ring-primary/30'
                        )}
                      />
                      {errors.name && <p className="text-red-400 text-xs mt-1">{errors.name}</p>}
                    </div>
                    <div>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="Your Email"
                        className={cn(
                          'w-full px-4 py-3.5 bg-white/5 border rounded-xl text-white placeholder-white/20 focus:outline-none focus:ring-1 transition-all duration-300',
                          errors.email ? 'border-red-500/50 focus:border-red-500 focus:ring-red-500/30' : 'border-white/10 focus:border-primary/50 focus:ring-primary/30'
                        )}
                      />
                      {errors.email && <p className="text-red-400 text-xs mt-1">{errors.email}</p>}
                    </div>
                  </div>
                  <div>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="Phone (optional)"
                      className="w-full px-4 py-3.5 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/20 focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/30 transition-all duration-300"
                    />
                  </div>
                  <div>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Your Message"
                      rows={5}
                      className={cn(
                        'w-full px-4 py-3.5 bg-white/5 border rounded-xl text-white placeholder-white/20 focus:outline-none focus:ring-1 transition-all duration-300 resize-none',
                        errors.message ? 'border-red-500/50 focus:border-red-500 focus:ring-red-500/30' : 'border-white/10 focus:border-primary/50 focus:ring-primary/30'
                      )}
                    />
                    {errors.message && <p className="text-red-400 text-xs mt-1">{errors.message}</p>}
                  </div>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full px-8 py-4 bg-btn-gradient text-white font-semibold rounded-xl hover:shadow-glow transition-all duration-500 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isSubmitting ? (
                      <><FaSpinner className="animate-spin" /> Sending...</>
                    ) : (
                      <><FaPaperPlane /> Send Message</>
                    )}
                  </button>
                </form>
              )}
            </GlassCard>
          </div>

          <div className="lg:col-span-2 space-y-6">
            {contactInfo.map((info) => (
              <ScrollReveal key={info.title}>
                <GlassCard className="p-6 flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary shrink-0">
                    <info.icon className="text-lg" />
                  </div>
                  <div>
                    <h4 className="font-heading font-semibold text-sm mb-1">{info.title}</h4>
                    <p className="text-white/40 text-sm whitespace-pre-line leading-relaxed">{info.content}</p>
                  </div>
                </GlassCard>
              </ScrollReveal>
            ))}
            
            <GlassCard className="p-0 overflow-hidden h-48">
              <div className="w-full h-full bg-gradient-to-br from-primary/10 to-accent/10 flex items-center justify-center">
                <div className="text-center">
                  <FaMapMarkerAlt className="text-3xl text-primary mx-auto mb-2" />
                  <p className="text-white/40 text-sm">Find us on the map</p>
                </div>
              </div>
            </GlassCard>
          </div>
        </div>
      </div>
    </section>
  )
}
