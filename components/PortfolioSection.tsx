'use client'

import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import { Project, Category } from '@/types'
import { getProjects } from '@/lib/cosmic'
import Image from 'next/image'

export default function PortfolioSection() {
  const [projects, setProjects] = useState<Project[]>([])
  const [loading, setLoading] = useState(true)
  const [selectedCategory, setSelectedCategory] = useState<string>('all')

  useEffect(() => {
    async function loadProjects() {
      try {
        const data = await getProjects()
        setProjects(data as Project[])
      } catch (error) {
        console.error('Error loading projects:', error)
      } finally {
        setLoading(false)
      }
    }
    loadProjects()
  }, [])

  const categories = ['all', ...Array.from(new Set(projects.map(p => p.metadata?.category?.title).filter(Boolean)))]

  const filteredProjects = selectedCategory === 'all'
    ? projects
    : projects.filter(p => p.metadata?.category?.title === selectedCategory)

  if (loading) {
    return (
      <section id="portfolio" className="py-24 bg-background-secondary">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-section font-bold text-gradient mb-4">Loading Portfolio...</h2>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section id="portfolio" className="py-24 bg-background-secondary">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-section font-bold text-gradient mb-4">Our Portfolio</h2>
          <p className="text-xl text-text-secondary max-w-2xl mx-auto">
            Showcasing our finest work and successful projects
          </p>
        </motion.div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-6 py-3 rounded-lg font-medium transition-all duration-300 ${
                selectedCategory === category
                  ? 'bg-gradient-to-r from-primary to-primary-purple text-white'
                  : 'bg-background border border-border text-text-secondary hover:border-primary'
              }`}
            >
              {category.charAt(0).toUpperCase() + category.slice(1)}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className="group relative overflow-hidden rounded-2xl bg-background border border-border hover:border-primary/50 transition-all duration-300"
            >
              {/* Project Image */}
              {project.metadata?.featured_image && (
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={`${project.metadata.featured_image.imgix_url}?w=800&h=600&fit=crop&auto=format,compress`}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
              )}

              {/* Project Info */}
              <div className="p-6">
                <h3 className="text-2xl font-bold text-white mb-2">{project.title}</h3>
                <p className="text-text-secondary mb-4">{project.metadata?.description}</p>
                
                {/* Technologies */}
                {project.metadata?.technologies && (
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.metadata.technologies.slice(0, 3).map((tech, i) => (
                      <span
                        key={i}
                        className="px-3 py-1 bg-background-secondary border border-primary/30 rounded-full text-xs text-primary"
                      >
                        {tech.title}
                      </span>
                    ))}
                  </div>
                )}

                {/* Links */}
                <div className="flex gap-4">
                  {project.metadata?.demo_url && (
                    <a
                      href={project.metadata.demo_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-primary hover:text-primary-purple transition-colors"
                    >
                      View Demo →
                    </a>
                  )}
                  {project.metadata?.github_url && (
                    <a
                      href={project.metadata.github_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-primary hover:text-primary-purple transition-colors"
                    >
                      GitHub →
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}