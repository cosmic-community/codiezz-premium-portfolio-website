'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { useEffect, useState } from 'react'
import { Testimonial } from '@/types'
import { getTestimonials } from '@/lib/cosmic'

export default function TestimonialsSection() {
  const [testimonials, setTestimonials] = useState<Testimonial[]>([])
  const [loading, setLoading] = useState(true)
  const [currentIndex, setCurrentIndex] = useState(0)

  useEffect(() => {
    async function loadTestimonials() {
      try {
        const data = await getTestimonials()
        setTestimonials(data as Testimonial[])
      } catch (error) {
        console.error('Error loading testimonials:', error)
      } finally {
        setLoading(false)
      }
    }
    loadTestimonials()
  }, [])

  useEffect(() => {
    if (testimonials.length === 0) return

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length)
    }, 5000)

    return () => clearInterval(interval)
  }, [testimonials.length])

  const handlePrevious = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length)
  }

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length)
  }

  if (loading || testimonials.length === 0) {
    return (
      <section className="py-24 bg-background">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-section font-bold text-gradient mb-4">Loading Testimonials...</h2>
          </div>
        </div>
      </section>
    )
  }

  const currentTestimonial = testimonials[currentIndex]

  if (!currentTestimonial) {
    return null
  }

  return (
    <section className="py-24 bg-background relative overflow-hidden">
      {/* Background Quote Marks */}
      <motion.div
        animate={{ opacity: [0.05, 0.1, 0.05] }}
        transition={{ duration: 3, repeat: Infinity }}
        className="absolute top-20 left-10 text-9xl text-primary font-serif"
      >
        "
      </motion.div>
      <motion.div
        animate={{ opacity: [0.05, 0.1, 0.05] }}
        transition={{ duration: 3, repeat: Infinity, delay: 1.5 }}
        className="absolute bottom-20 right-10 text-9xl text-primary-purple font-serif rotate-180"
      >
        "
      </motion.div>

      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-section font-bold text-gradient mb-4">What Clients Say</h2>
          <p className="text-xl text-text-secondary max-w-2xl mx-auto">
            Trusted by businesses worldwide
          </p>
        </motion.div>

        <div className="max-w-4xl mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, rotateY: 90 }}
              animate={{ opacity: 1, rotateY: 0 }}
              exit={{ opacity: 0, rotateY: -90 }}
              transition={{ duration: 0.5 }}
              className="relative"
            >
              <div className="bg-background-secondary/50 backdrop-blur-xl border border-border rounded-3xl p-12 shadow-2xl">
                {/* Rating Stars */}
                {currentTestimonial.metadata?.rating && (
                  <div className="flex justify-center gap-2 mb-8">
                    {[...Array(5)].map((_, i) => (
                      <svg
                        key={i}
                        className={`w-6 h-6 ${
                          i < currentTestimonial.metadata.rating
                            ? 'text-warning'
                            : 'text-text-muted'
                        }`}
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                  </div>
                )}

                {/* Testimonial Content */}
                <p className="text-xl md:text-2xl text-text-secondary text-center mb-8 leading-relaxed">
                  "{currentTestimonial.metadata?.content}"
                </p>

                {/* Author Info */}
                <div className="flex items-center justify-center gap-4">
                  {currentTestimonial.metadata?.avatar && (
                    <img
                      src={`${currentTestimonial.metadata.avatar.imgix_url}?w=128&h=128&fit=crop&auto=format,compress`}
                      alt={currentTestimonial.metadata.author_name || ''}
                      className="w-16 h-16 rounded-full border-2 border-primary"
                    />
                  )}
                  <div className="text-left">
                    <h4 className="text-white font-semibold">{currentTestimonial.metadata?.author_name}</h4>
                    <p className="text-text-secondary text-sm">{currentTestimonial.metadata?.author_role}</p>
                    {currentTestimonial.metadata?.company && (
                      <p className="text-primary text-sm">{currentTestimonial.metadata.company}</p>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Navigation */}
          <div className="flex justify-center items-center gap-8 mt-12">
            <button
              onClick={handlePrevious}
              className="w-12 h-12 rounded-full border border-primary text-primary hover:bg-primary hover:text-white transition-all duration-300"
              aria-label="Previous testimonial"
            >
              ←
            </button>
            <div className="flex gap-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                  className={`w-3 h-3 rounded-full transition-all duration-300 ${
                    index === currentIndex ? 'bg-primary w-8' : 'bg-border'
                  }`}
                  aria-label={`Go to testimonial ${index + 1}`}
                />
              ))}
            </div>
            <button
              onClick={handleNext}
              className="w-12 h-12 rounded-full border border-primary text-primary hover:bg-primary hover:text-white transition-all duration-300"
              aria-label="Next testimonial"
            >
              →
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}