export interface User {
  id: string;
  email: string;
  name: string;
}

export interface Restaurant {
  id: string;
  name: string;
  description: string;
  image: string;
}

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category: string;
}

export interface PortfolioItem {
  id: number;
  name: string;
  category: string;
  type: 'burger' | 'pizza' | 'kebab';
  image: string;
  description: string;
  features: string[];
  rating: number;
  reviews: number;
  price: string;
  tags: string[];
  color: string;
}

export {};