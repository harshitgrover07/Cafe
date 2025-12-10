export enum DietaryType {
  VEG = 'V',
  VEGAN = 'VG',
  GLUTEN_FREE = 'GF',
  NON_VEG = 'NV'
}

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  dietary: DietaryType[];
  popular?: boolean;
}

export interface Review {
  id: string;
  author: string;
  text: string;
  rating: number;
  date: string;
  source: string;
}

export interface Reservation {
  id: string;
  name: string;
  email?: string;
  phone: string;
  date: string;
  time: string;
  guests: number;
  status: 'pending' | 'confirmed' | 'cancelled';
  requests?: string;
  createdAt: string;
}

export interface Notification {
  id: string;
  message: string;
  type: 'info' | 'success' | 'warning' | 'error';
  timestamp: Date;
  read: boolean;
  relatedId?: string;
}

export interface BusinessInfo {
  name: string;
  address: string;
  shortAddress: string;
  phone: string;
  displayPhone: string;
  plusCode: string;
  rating: number;
  reviewCount: number;
  email: string;
  coords: {
    lat: number;
    lng: number;
  }
}