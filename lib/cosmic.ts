import { createBucketClient } from '@cosmicjs/sdk'

export const cosmic = createBucketClient({
  bucketSlug: process.env.COSMIC_BUCKET_SLUG as string,
  readKey: process.env.COSMIC_READ_KEY as string,
  writeKey: process.env.COSMIC_WRITE_KEY as string,
})

// Simple error helper for Cosmic SDK
function hasStatus(error: unknown): error is { status: number } {
  return typeof error === 'object' && error !== null && 'status' in error;
}

// Service functions
export async function getServices() {
  try {
    const response = await cosmic.objects
      .find({
        type: 'services',
      })
      .props(['id', 'title', 'slug', 'metadata'])
      .depth(1);
    
    return response.objects;
  } catch (error) {
    if (hasStatus(error) && error.status === 404) {
      return [];
    }
    throw new Error('Failed to fetch services');
  }
}

// Project functions
export async function getProjects() {
  try {
    const response = await cosmic.objects
      .find({
        type: 'projects',
      })
      .props(['id', 'title', 'slug', 'metadata'])
      .depth(1);
    
    return response.objects;
  } catch (error) {
    if (hasStatus(error) && error.status === 404) {
      return [];
    }
    throw new Error('Failed to fetch projects');
  }
}

export async function getProjectBySlug(slug: string) {
  try {
    const response = await cosmic.objects
      .findOne({
        type: 'projects',
        slug,
      })
      .props(['id', 'title', 'slug', 'content', 'metadata'])
      .depth(1);
    
    return response.object;
  } catch (error) {
    if (hasStatus(error) && error.status === 404) {
      return null;
    }
    throw new Error('Failed to fetch project');
  }
}

// Team functions
export async function getTeamMembers() {
  try {
    const response = await cosmic.objects
      .find({
        type: 'team',
      })
      .props(['id', 'title', 'slug', 'metadata'])
      .depth(1);
    
    return response.objects;
  } catch (error) {
    if (hasStatus(error) && error.status === 404) {
      return [];
    }
    throw new Error('Failed to fetch team members');
  }
}

// Testimonial functions
export async function getTestimonials() {
  try {
    const response = await cosmic.objects
      .find({
        type: 'testimonials',
      })
      .props(['id', 'title', 'metadata'])
      .depth(1);
    
    return response.objects;
  } catch (error) {
    if (hasStatus(error) && error.status === 404) {
      return [];
    }
    throw new Error('Failed to fetch testimonials');
  }
}

// Technology functions
export async function getTechnologies() {
  try {
    const response = await cosmic.objects
      .find({
        type: 'technologies',
      })
      .props(['id', 'title', 'slug', 'metadata'])
      .depth(1);
    
    return response.objects;
  } catch (error) {
    if (hasStatus(error) && error.status === 404) {
      return [];
    }
    throw new Error('Failed to fetch technologies');
  }
}

// Blog functions
export async function getBlogPosts() {
  try {
    const response = await cosmic.objects
      .find({
        type: 'posts',
      })
      .props(['id', 'title', 'slug', 'metadata'])
      .depth(1);
    
    const posts = response.objects.sort((a, b) => {
      const dateA = new Date(a.metadata?.published_date || '').getTime();
      const dateB = new Date(b.metadata?.published_date || '').getTime();
      return dateB - dateA;
    });
    
    return posts;
  } catch (error) {
    if (hasStatus(error) && error.status === 404) {
      return [];
    }
    throw new Error('Failed to fetch blog posts');
  }
}

export async function getBlogPostBySlug(slug: string) {
  try {
    const response = await cosmic.objects
      .findOne({
        type: 'posts',
        slug,
      })
      .props(['id', 'title', 'slug', 'content', 'metadata'])
      .depth(1);
    
    return response.object;
  } catch (error) {
    if (hasStatus(error) && error.status === 404) {
      return null;
    }
    throw new Error('Failed to fetch blog post');
  }
}

// Site settings functions
export async function getSiteSettings() {
  try {
    const response = await cosmic.objects
      .findOne({
        type: 'site-settings',
      })
      .props(['id', 'title', 'metadata'])
      .depth(1);
    
    return response.object;
  } catch (error) {
    if (hasStatus(error) && error.status === 404) {
      return null;
    }
    throw new Error('Failed to fetch site settings');
  }
}

// Contact form submission
export async function submitContactForm(data: {
  name: string;
  email: string;
  phone?: string;
  company?: string;
  message: string;
}) {
  try {
    const response = await cosmic.objects.insertOne({
      type: 'contacts',
      title: data.name,
      metadata: {
        email: data.email,
        phone: data.phone || '',
        company: data.company || '',
        message: data.message,
        status: 'Pending',
      },
    });
    
    return response.object;
  } catch (error) {
    console.error('Error submitting contact form:', error);
    throw new Error('Failed to submit contact form');
  }
}