import HeroSection from '@/components/HeroSection'
import ServicesSection from '@/components/ServicesSection'
import PortfolioSection from '@/components/PortfolioSection'
import TechStackSection from '@/components/TechStackSection'
import StatisticsSection from '@/components/StatisticsSection'
import TestimonialsSection from '@/components/TestimonialsSection'
import BlogSection from '@/components/BlogSection'
import ContactSection from '@/components/ContactSection'

export default function Home() {
  return (
    <>
      <HeroSection />
      <ServicesSection />
      <PortfolioSection />
      <TechStackSection />
      <StatisticsSection />
      <TestimonialsSection />
      <BlogSection />
      <ContactSection />
    </>
  )
}