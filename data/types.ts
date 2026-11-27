export type StoreName = 'Amazon India' | 'Flipkart' | 'Myntra' | 'Tata CLiQ' | 'Official Store' | 'Other';

export interface Product {
  id: string;
  slug: string;
  name: string;
  tagline: string;
  category: string;
  categorySlug: string;
  price: number; // in INR
  originalPrice?: number; // verified original price only
  lastVerifiedDate: string; // e.g. "2026-11-20"
  store: StoreName;
  affiliateUrl: string;
  rating?: number; // optional, only if verified
  ratingCount?: number;
  featured: boolean;
  trending: boolean;
  under999: boolean;
  editorsPick: boolean;
  newArrival: boolean;
  images: string[];
  thumbnail: string;
  description: string;
  editorialReview: string; // "Why we selected this"
  specs: { [key: string]: string };
  pros: string[];
  cons: string[];
  bestFor: string[];
  tags: string[];
  published: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface Category {
  id: string;
  slug: string;
  name: string;
  tagline: string;
  description: string;
  image: string;
  accentColor?: string;
  itemCount?: number;
}

export interface GuideArticle {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  excerpt: string;
  category: string;
  categorySlug: string;
  readTime: string; // e.g. "6 min read"
  publishDate: string;
  author: {
    name: string;
    role: string;
    avatar: string;
  };
  coverImage: string;
  tableOfContents: { id: string; title: string }[];
  featuredProductIds: string[];
  content: {
    type: 'paragraph' | 'heading' | 'product_highlight' | 'callout' | 'quote';
    value?: string;
    level?: number;
    productId?: string;
    caption?: string;
  }[];
  published: boolean;
}

export interface Collection {
  id: string;
  slug: string;
  name: string;
  headline: string;
  description: string;
  bannerImage: string;
  productIds: string[];
}

