'use client'

import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import { Technology } from '@/types'
import { getTechnologies } from '@/lib/cosmic'

export default function TechStackSection() {
  const [technologies, setTechnologies] = useState<Technology[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function loadTechnologies() {
      try {
        const data = await getTechnologies()
        setTechnologies(data as Technology[])
      } catch (error) {
        console.error('Error loading technologies:', error)
      } finally {
        setLoading(false)
      }
    }
    loadTechnologies()
  }, [])

  if (loading) {
    return (
      <section className="py-24 bg-background overflow-hidden">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-section font-bold text-gradient mb-4">Loading Technologies...</h2>
          </div>
        </div>
      </section>
    )
  }

  // Duplicate technologies for infinite scroll effect
  const duplicatedTechs = [...technologies, ...technologies]

  return (
    <section className="py-24 bg-background overflow-hidden">
      <div className="container mx-auto px-6 mb-16">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <h2 className="text-section font-bold text-gradient mb-4">Technology Stack</h2>
          <p className="text-xl text-text-secondary max-w-2xl mx-auto">
            Powered by the latest and most reliable technologies
          </p>
        </motion.div>
      </div>

      {/* Infinite Carousel */}
      <div className="relative">
        <div className="flex animate-scroll">
          {duplicatedTechs.map((tech, index) => (
            <motion.div
              key={`${tech.id}-${index}`}
              whileHover={{ scale: 1.1 }}
              className="flex-shrink-0 mx-8"
            >
              <div className="w-32 h-32 flex items-center justify-center rounded-2xl bg-background-secondary border border-border hover:border-primary/50 transition-all duration-300 group">
                {tech.metadata?.logo && (
                  <img
                    src={`${tech.metadata.logo.imgix_url}?w=128&h=128&fit=contain&auto=format,compress`}
                    alt={tech.title}
                    className="w-16 h-16 object-contain grayscale group-hover:grayscale-0 transition-all duration-300"
                  />
                )}
              </div>
              <p className="text-center mt-4 text-text-secondary text-sm">{tech.title}</p>
            </motion.div>
          ))}
        </div>
      </div>

      <style jsx>{`
        @keyframes scroll {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }
        .animate-scroll {
          animation: scroll 30s linear infinite;
        }
        .animate-scroll:hover {
          animation-play-state: paused;
        }
      `}</style>
    </section>
  )
}