'use client'

import { motion } from 'framer-motion'
import { useEffect, useState, useRef } from 'react'

export default function StatisticsSection() {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.3 }
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  const statistics = [
    { number: 150, suffix: '+', label: 'Projects Completed', icon: '🚀' },
    { number: 50, suffix: '+', label: 'Happy Clients', icon: '😊' },
    { number: 98, suffix: '%', label: 'Client Satisfaction', icon: '⭐' },
    { number: 5, suffix: '+', label: 'Years Experience', icon: '💼' },
  ]

  const CountUp = ({ end, suffix }: { end: number; suffix: string }) => {
    const [count, setCount] = useState(0)

    useEffect(() => {
      if (!isVisible) return

      let startTime: number
      const duration = 2000
      const startValue = 0

      const animate = (currentTime: number) => {
        if (!startTime) startTime = currentTime
        const progress = (currentTime - startTime) / duration

        if (progress < 1) {
          setCount(Math.floor(startValue + (end - startValue) * progress))
          requestAnimationFrame(animate)
        } else {
          setCount(end)
        }
      }

      requestAnimationFrame(animate)
    }, [isVisible, end])

    return (
      <span className="text-5xl md:text-6xl font-bold text-gradient">
        {count}{suffix}
      </span>
    )
  }

  return (
    <section ref={sectionRef} className="py-24 bg-background-secondary relative overflow-hidden">
      {/* Animated wave background */}
      <div className="absolute inset-0 opacity-10">
        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <motion.path
            d="M0,100 Q250,50 500,100 T1000,100 V200 H0 Z"
            fill="url(#gradient)"
            animate={{
              d: [
                "M0,100 Q250,50 500,100 T1000,100 V200 H0 Z",
                "M0,100 Q250,150 500,100 T1000,100 V200 H0 Z",
                "M0,100 Q250,50 500,100 T1000,100 V200 H0 Z",
              ],
            }}
            transition={{
              duration: 5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
          <defs>
            <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#00D4FF" />
              <stop offset="100%" stopColor="#7B2FFF" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-section font-bold text-gradient mb-4">By the Numbers</h2>
          <p className="text-xl text-text-secondary max-w-2xl mx-auto">
            Our track record speaks for itself
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {statistics.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              viewport={{ once: true }}
              className="text-center p-8 rounded-2xl bg-background/50 backdrop-blur-lg border border-border hover:border-primary/50 transition-all duration-300"
            >
              <motion.div
                animate={{
                  rotate: [0, 10, -10, 0],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="text-5xl mb-4"
              >
                {stat.icon}
              </motion.div>
              <div className="mb-2">
                <CountUp end={stat.number} suffix={stat.suffix} />
              </div>
              <p className="text-text-secondary">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}