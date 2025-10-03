'use client'

import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import { BlogPost } from '@/types'
import { getBlogPosts } from '@/lib/cosmic'

export default function BlogSection() {
  const [posts, setPosts] = useState<BlogPost[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function loadPosts() {
      try {
        const data = await getBlogPosts()
        setPosts((data as BlogPost[]).slice(0, 3)) // Only show 3 latest posts
      } catch (error) {
        console.error('Error loading posts:', error)
      } finally {
        setLoading(false)
      }
    }
    loadPosts()
  }, [])

  if (loading) {
    return (
      <section id="blog" className="py-24 bg-background-secondary">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-section font-bold text-gradient mb-4">Loading Blog...</h2>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section id="blog" className="py-24 bg-background-secondary">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-section font-bold text-gradient mb-4">Latest Insights</h2>
          <p className="text-xl text-text-secondary max-w-2xl mx-auto">
            Stay updated with our latest articles and tech insights
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {posts.map((post, index) => (
            <motion.article
              key={post.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              viewport={{ once: true }}
              className="group bg-background rounded-2xl overflow-hidden border border-border hover:border-primary/50 transition-all duration-300"
            >
              {post.metadata?.featured_image && (
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={`${post.metadata.featured_image.imgix_url}?w=800&h=600&fit=crop&auto=format,compress`}
                    alt={post.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                </div>
              )}
              <div className="p-6">
                {post.metadata?.category && (
                  <span className="text-primary text-sm font-semibold">
                    {post.metadata.category.title}
                  </span>
                )}
                <h3 className="text-xl font-bold text-white mt-2 mb-3 group-hover:text-gradient transition-all duration-300">
                  {post.title}
                </h3>
                <p className="text-text-secondary mb-4 line-clamp-2">
                  {post.metadata?.excerpt}
                </p>
                <div className="flex items-center justify-between text-sm text-text-muted">
                  {post.metadata?.reading_time && (
                    <span>{post.metadata.reading_time} min read</span>
                  )}
                  {post.metadata?.published_date && (
                    <span>{new Date(post.metadata.published_date).toLocaleDateString()}</span>
                  )}
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <a
            href="/blog"
            className="inline-flex items-center gap-2 px-8 py-4 border-2 border-primary text-primary rounded-lg font-semibold hover:bg-primary hover:text-white transition-all duration-300"
          >
            View All Articles
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </a>
        </motion.div>
      </div>
    </section>
  )
}