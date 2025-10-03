export interface CosmicObject {
  id: string;
  slug: string;
  title: string;
  content?: string;
  metadata: Record<string, any>;
  type: string;
  created_at: string;
  modified_at: string;
}

export interface Service extends CosmicObject {
  type: 'services';
  metadata: {
    description?: string;
    icon?: string;
    features?: string[];
    is_featured?: boolean;
    order?: number;
  };
}

export interface Project extends CosmicObject {
  type: 'projects';
  metadata: {
    description?: string;
    featured_image?: {
      url: string;
      imgix_url: string;
    };
    category?: Category;
    technologies?: Technology[];
    demo_url?: string;
    github_url?: string;
    case_study?: string;
    year?: string;
    is_featured?: boolean;
  };
}

export interface Category extends CosmicObject {
  type: 'categories';
  metadata: {
    description?: string;
    color?: string;
  };
}

export interface Technology extends CosmicObject {
  type: 'technologies';
  metadata: {
    logo?: {
      url: string;
      imgix_url: string;
    };
    category?: string;
    website_url?: string;
  };
}

export interface TeamMember extends CosmicObject {
  type: 'team';
  metadata: {
    role?: string;
    bio?: string;
    avatar?: {
      url: string;
      imgix_url: string;
    };
    social_links?: {
      linkedin?: string;
      twitter?: string;
      github?: string;
    };
  };
}

export interface Testimonial extends CosmicObject {
  type: 'testimonials';
  metadata: {
    content?: string;
    author_name?: string;
    author_role?: string;
    company?: string;
    rating?: number;
    avatar?: {
      url: string;
      imgix_url: string;
    };
  };
}

export interface BlogPost extends CosmicObject {
  type: 'posts';
  metadata: {
    excerpt?: string;
    content?: string;
    featured_image?: {
      url: string;
      imgix_url: string;
    };
    author?: TeamMember;
    category?: Category;
    tags?: string[];
    published_date: string;
    reading_time?: number;
  };
}

export interface ContactSubmission extends CosmicObject {
  type: 'contacts';
  metadata: {
    email?: string;
    phone?: string;
    company?: string;
    message?: string;
    status?: 'Pending' | 'Contacted' | 'Resolved';
  };
}

export interface SiteSettings extends CosmicObject {
  type: 'site-settings';
  metadata: {
    site_name?: string;
    tagline?: string;
    description?: string;
    logo?: {
      url: string;
      imgix_url: string;
    };
    social_links?: {
      linkedin?: string;
      twitter?: string;
      github?: string;
      instagram?: string;
    };
    contact_email?: string;
    contact_phone?: string;
  };
}

export type PostStatus = 'published' | 'draft' | 'archived';
export type ContactStatus = 'Pending' | 'Contacted' | 'Resolved';