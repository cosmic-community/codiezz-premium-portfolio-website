'use client'

import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import { Service } from '@/types'
import { getServices } from '@/lib/cosmic'

export default function ServicesSection() {
  const [services, setServices] = useState<Service[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function loadServices() {
      try {
        const data = await getServices()
        setServices(data as Service[])
      } catch (error) {
        console.error('Error loading services:', error)
      } finally {
        setLoading(false)
      }
    }
    loadServices()
  }, [])

  if (loading) {
    return (
      <section id="services" className="py-24 bg-background">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-section font-bold text-gradient mb-4">Loading Services...</h2>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section id="services" className="py-24 bg-background">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-section font-bold text-gradient mb-4">Our Services</h2>
          <p className="text-xl text-text-secondary max-w-2xl mx-auto">
            Comprehensive solutions to transform your digital presence
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              viewport={{ once: true }}
              whileHover={{
                y: -10,
                transition: { duration: 0.3 },
              }}
              className="relative group"
            >
              <div className="bg-background-secondary border border-border rounded-2xl p-8 h-full transition-all duration-300 hover:border-primary/50">
                {/* Animated border gradient */}
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-primary to-primary-purple opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10 blur-xl" />
                
                {/* Icon */}
                {service.metadata?.icon && (
                  <motion.div
                    whileHover={{ rotate: 360, scale: 1.1 }}
                    transition={{ duration: 0.6 }}
                    className="w-16 h-16 rounded-full bg-gradient-to-r from-primary to-primary-purple flex items-center justify-center mb-6"
                  >
                    <span className="text-3xl">{service.metadata.icon}</span>
                  </motion.div>
                )}
                
                <h3 className="text-2xl font-bold text-white mb-4">{service.title}</h3>
                <p className="text-text-secondary mb-6">{service.metadata?.description}</p>
                
                {service.metadata?.features && (
                  <ul className="space-y-2 mb-6">
                    {service.metadata.features.map((feature: string, i: number) => (
                      <li key={i} className="text-text-secondary text-sm flex items-start">
                        <span className="text-primary mr-2">✓</span>
                        {feature}
                      </li>
                    ))}
                  </ul>
                )}
                
                <button className="flex items-center gap-2 text-primary hover:gap-4 transition-all duration-300">
                  Learn More
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}