# Codiezz - Premium Portfolio Website

![App Preview](https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=1200&h=300&fit=crop&auto=format)

A cutting-edge, dark-themed portfolio website built with Next.js 15 and Cosmic CMS. Features sophisticated animations, glassmorphism effects, and dynamic content management.

## Features

- 🎨 **Premium Dark Theme** - Deep charcoal aesthetics with electric cyan and purple accents
- ✨ **Advanced Animations** - Particle networks, floating shapes, gradient morphing, and smooth transitions
- 🎭 **Glassmorphism UI** - Backdrop blur navigation, transparent cards with gradient borders
- 🖱️ **Custom Cursor** - Interactive cursor with magnetic effects and hover states
- 📱 **Fully Responsive** - Optimized for desktop (1920px), laptop (1366px), tablet (768px), and mobile (375px)
- 🚀 **Performance Optimized** - GPU-accelerated animations, lazy loading, intersection observers
- ♿ **Accessible** - ARIA labels, keyboard navigation, reduced motion support, screen reader optimized
- 📊 **Dynamic Content** - Powered by Cosmic CMS for easy content updates
- 🎯 **Interactive Elements** - Magnetic buttons, 3D card transforms, ripple effects
- 📈 **Count-Up Statistics** - Animated counters triggered on scroll
- 🎪 **3D Testimonials** - Perspective carousel with auto-rotation
- 🔄 **Infinite Tech Carousel** - Auto-scrolling technology logos with hover effects
- 📝 **Contact Form** - Gradient focus states with validation and submission handling

## Clone this Project

## Clone this Project

Want to create your own version of this project with all the content and structure? Clone this Cosmic bucket and code repository to get started instantly:

[![Clone this Project](https://img.shields.io/badge/Clone%20this%20Project-29abe2?style=for-the-badge&logo=cosmic&logoColor=white)](https://app.cosmicjs.com/projects/new?clone_bucket=68e0295d260d9dd939d1b975&clone_repository=68e02c1b260d9dd939d1b97c)

## Prompts

This application was built using the following prompts to generate the content structure and code:

### Content Model Prompt

> "Comprehensive Design Prompt for Codiezz Portfolio Website
> Overall Design Philosophy
> Create a premium dark-themed portfolio website for Codiezz that embodies sophistication, innovation, and technical excellence. The design should feel like entering a high-tech command center with smooth, fluid animations and a futuristic yet professional aesthetic.
> 
> Color Palette
> Primary Colors:
> Background Base: #0A0A0B (Deep charcoal black)
> Background Secondary: #111113 (Slightly lighter black for cards)
> Primary Accent: #00D4FF (Electric cyan blue)
> Secondary Accent: #7B2FFF (Deep purple)
> Tertiary Accent: #FF006E (Neon pink for CTAs)
> Supporting Colors:
> Text Primary: #FFFFFF (Pure white)
> Text Secondary: #B8BCC8 (Light gray)
> Text Muted: #6B7280 (Muted gray)
> Border Color: #1F2028 (Dark gray)
> Gradient Overlay: Linear gradient from #00D4FF to #7B2FFF at 135°
> Success: #10B981 (Emerald green)
> Warning: #F59E0B (Amber)
> Error: #EF4444 (Red)
> Typography
> Headings: "Space Grotesk" or "Inter" - Bold weight
> Body Text: "Inter" - Regular weight
> Code/Tech Elements: "JetBrains Mono" or "Fira Code"
> Font Sizes:
> H1: 72px (Hero), 56px (Sections)
> H2: 42px
> H3: 32px
> Body: 18px
> Small: 14px
> [... full design specifications as provided ...]"

### Code Generation Prompt

> "Build a premium dark-themed portfolio website for Codiezz with sophisticated animations, glassmorphism effects, and dynamic content management through Cosmic CMS. Include animated hero section, services grid, portfolio gallery, tech stack carousel, statistics counters, testimonials slider, and contact form with all the advanced interactions specified in the design document."

The app has been tailored to work with your existing Cosmic content structure and includes all the features requested above.

## Technologies

- **Framework**: Next.js 15 with App Router
- **Content Management**: Cosmic CMS
- **Styling**: Tailwind CSS with custom theme
- **Typography**: Space Grotesk, Inter, JetBrains Mono
- **Animations**: Framer Motion, CSS transforms
- **Language**: TypeScript
- **Package Manager**: Bun

## Getting Started

### Prerequisites

- Node.js 18+ or Bun
- Cosmic account and bucket

### Installation

1. Clone the repository
2. Install dependencies:

```bash
bun install
```

3. Create a `.env.local` file with your Cosmic credentials:

```env
COSMIC_BUCKET_SLUG=your-bucket-slug
COSMIC_READ_KEY=your-read-key
COSMIC_WRITE_KEY=your-write-key
```

4. Run the development server:

```bash
bun dev
```

5. Open [http://localhost:3000](http://localhost:3000)

## Cosmic SDK Examples

### Fetching Services

```typescript
const { objects: services } = await cosmic.objects
  .find({
    type: 'services',
  })
  .props(['id', 'title', 'slug', 'metadata'])
  .depth(1)
```

### Fetching Portfolio Projects

```typescript
const { objects: projects } = await cosmic.objects
  .find({
    type: 'projects',
  })
  .props(['id', 'title', 'slug', 'metadata'])
  .depth(1)
```

### Fetching Testimonials

```typescript
const { objects: testimonials } = await cosmic.objects
  .find({
    type: 'testimonials',
  })
  .props(['id', 'title', 'metadata'])
  .depth(1)
```

### Submitting Contact Form

```typescript
await cosmic.objects.insertOne({
  type: 'contacts',
  title: formData.name,
  metadata: {
    email: formData.email,
    message: formData.message,
    status: 'Pending',
  },
})
```

## Cosmic CMS Integration

This application uses Cosmic CMS to manage all dynamic content:

- **Services**: Service offerings with icons, descriptions, and featured status
- **Projects**: Portfolio projects with images, technologies, categories, and case studies
- **Team Members**: Team profiles with roles, bios, avatars, and social links
- **Testimonials**: Client testimonials with ratings, company info, and avatars
- **Blog Posts**: Technical articles with categories, tags, authors, and featured images
- **Technologies**: Tech stack items with logos and categories
- **Contact Submissions**: Form submissions with status tracking
- **Site Settings**: Global configuration including navigation, social links, and contact info

Content can be updated in real-time through the Cosmic dashboard without requiring code deployment.

## Deployment

### Deploy to Vercel

1. Push your code to GitHub
2. Import your repository in Vercel
3. Add environment variables:
   - `COSMIC_BUCKET_SLUG`
   - `COSMIC_READ_KEY`
   - `COSMIC_WRITE_KEY`
4. Deploy

### Deploy to Netlify

1. Push your code to GitHub
2. Connect your repository in Netlify
3. Add environment variables in Site Settings
4. Deploy

## Performance Features

- GPU-accelerated CSS animations
- Intersection Observer for scroll animations
- Debounced scroll events
- Lazy loading for images and components
- Font preloading (Space Grotesk, Inter, JetBrains Mono)
- WebP image format with fallbacks
- Optimized imgix image delivery

## Accessibility

- Reduced motion option for users with motion sensitivity
- High contrast mode support
- Full keyboard navigation
- ARIA labels on all interactive elements
- Focus trap for modals and overlays
- Screen reader optimized content structure

---

Built with [Cosmic](https://www.cosmicjs.com/docs) - The Headless CMS for modern applications

<!-- README_END -->