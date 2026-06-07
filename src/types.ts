export interface Amenity {
  id: string;
  title: string;
  description: string;
  icon: string; // Emoji character
  isDark?: boolean;
  image?: string;
}

export interface Activity {
  id: string;
  name: string;
  tagline: string;
  icon: string; // Emoji character
  image: string;
}

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  location: string;
}

export interface PricingPlan {
  id: string;
  dayType: string;
  title: string;
  price: string;
  priceLabel: string;
  description: string;
  features: string[];
  isPopular?: boolean;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: string;
  size: 'short' | 'medium' | 'tall';
  image: string;
}

export interface BookingForm {
  name: string;
  phone: string;
  email: string;
  checkIn: string;
  checkOut: string;
  guests: number;
  message: string;
}
