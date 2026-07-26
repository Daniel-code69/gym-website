import { motion } from 'framer-motion'
import { FaInstagram, FaTwitter, FaLinkedinIn, FaStar } from 'react-icons/fa'
import SectionTitle from '../ui/SectionTitle'
import ScrollReveal from '../ui/ScrollReveal'
import { trainers } from '../../data/trainers'
import { staggerContainer, staggerItem } from '../../utils/animations'

export default function Trainers() {
  return (
    <section id="trainers" className="relative py-24 md:py-32 overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 bg-accent/5 rounded-full blur-[100px]" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          subtitle="Our Team"
          title="Meet Your Trainers"
          description="World-class coaches dedicated to helping you achieve your fitness goals."
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {trainers.map((trainer: Trainer) => (
            <motion.div key={trainer.id} variants={staggerItem} className="group">
              <div className="glass-card overflow-hidden">
                <div className="relative overflow-hidden aspect-[3/4]">
                  <img
                    src={trainer.image}
                    alt={trainer.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#090909] via-transparent to-transparent opacity-60" />
                  
                  <div className="absolute bottom-4 left-4 right-4">
                    <h3 className="font-heading text-lg font-bold">{trainer.name}</h3>
                    <p className="text-primary text-sm">{trainer.role}</p>
                  </div>

                  <div className="absolute inset-0 bg-[#090909]/80 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                    <div className="text-center p-6">
                      <p className="text-sm text-white/70 mb-4">{trainer.bio}</p>
                      <div className="flex flex-wrap gap-2 justify-center mb-4">
                        {trainer.specialization.map((s) => (
                          <span key={s} className="text-xs px-3 py-1 rounded-full bg-white/10 text-white/70">
                            {s}
                          </span>
                        ))}
                      </div>
                      <div className="flex items-center justify-center gap-2 text-accent mb-4">
                        <FaStar className="text-sm" />
                        <span className="text-sm font-medium">{trainer.experience} Years</span>
                      </div>
                      <div className="flex justify-center gap-3">
                        {trainer.social.instagram && (
                          <a href={trainer.social.instagram} className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-white/60 hover:bg-primary hover:text-white transition-all duration-300">
                            <FaInstagram />
                          </a>
                        )}
                        {trainer.social.twitter && (
                          <a href={trainer.social.twitter} className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-white/60 hover:bg-primary hover:text-white transition-all duration-300">
                            <FaTwitter />
                          </a>
                        )}
                        {trainer.social.linkedin && (
                          <a href={trainer.social.linkedin} className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-white/60 hover:bg-primary hover:text-white transition-all duration-300">
                            <FaLinkedinIn />
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
