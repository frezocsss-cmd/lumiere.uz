export interface Service {
  id: string;
  title: string;
  shortDescription: string;
  description: string;
  category: string;
  price: number;
  durationMinutes: number;
  imageUrl: string;
  benefits: string[];
  isActive: boolean;
}

export type BookingStatus = 'pending' | 'confirmed' | 'cancelled';

export interface Booking {
  id: string;
  customerName: string;
  customerPhone: string;
  serviceId: string;
  bookingDate: string;
  startTime: string;
  endTime: string;
  status: BookingStatus;
  createdAt: string;
  notes?: string;
}

export interface WorkingDay {
  weekday: number;
  isWorking: boolean;
  openingTime: string;
  closingTime: string;
  breakStart: string | null;
  breakEnd: string | null;
}

export interface BlockedSlot {
  id: string;
  bookingDate: string;
  startTime: string;
  endTime: string;
  reason: string;
}

export interface BusinessSettings {
  businessName: string;
  tagline: string;
  city: string;
  phone: string;
  phoneDisplay: string;
  email: string;
  instagram: string;
  instagramUrl: string;
  telegram: string;
  telegramUrl: string;
  address: string;
  workingHours: string;
  mapUrl: string;
}

export interface Specialist {
  name: string;
  role: string;
  experience: string;
  imageUrl: string;
  detailImageUrl: string;
  bio: string[];
  facts: { value: string; label: string }[];
  skills: string[];
}

export interface Testimonial {
  id: string;
  name: string;
  service: string;
  text: string;
  rating: number;
  initials: string;
}

export interface GalleryItem {
  id: string;
  imageUrl: string;
  title: string;
  category: string;
  span: string;
}

export interface ToastMessage {
  id: number;
  message: string;
  type: 'success' | 'error' | 'info';
}
