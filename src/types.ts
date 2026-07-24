export type PropertyStatus = 'For Sale' | 'For Rent' | 'Pending';

export interface Property {
  id: string;
  name: string;
  address: string;
  neighborhood: string;
  price: string;
  numericPrice: number;
  status: PropertyStatus;
  beds: number;
  baths: string | number;
  sqft: number;
  description: string;
  heroImage: string;
  galleryImages: string[];
  narrative: string[];
  features: string[];
  yearBuilt?: number;
}

export interface TeamMember {
  id: string;
  name: string;
  title: string;
  bio: string;
  email: string;
  phone: string;
  image: string;
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string[];
  category: 'Market Trends' | 'Neighborhood Guides' | 'Buyer Tips' | 'Design & Living';
  categoryColor: 'blue' | 'green' | 'orange' | 'red';
  authorName: string;
  authorTitle: string;
  authorAvatar: string;
  date: string;
  readTime: string;
  image: string;
  isFeatured?: boolean;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export interface ContactFormData {
  name: string;
  email: string;
  phone?: string;
  hearAbout: string;
  message: string;
  propertyInterest?: string;
}
