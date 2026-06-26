export interface InventoryItem {
  id: string;
  name: string;
  status: 'Ready' | 'Sesuai Ketersediaan' | 'Terbatas';
  iconName: string;
  description: string;
  specs: string[];
}

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  iconName: string;
  features: string[];
}

export interface AdvantageItem {
  id: string;
  title: string;
  description: string;
  iconName: string;
}

export interface PricePackage {
  id: string;
  name: string;
  price: string;
  period: string;
  badge: string;
  features: string[];
  isPopular: boolean;
  color: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  location: string;
  imageUrl: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface BookingFormInput {
  name: string;
  phone: string;
  companyName?: string;
  projectLocation: string;
  projectType: string;
  itemQuantities: Record<string, number>;
  rentalDuration: string;
  durationUnit: 'Hari' | 'Minggu' | 'Bulan';
  startDate: string;
  notes?: string;
}
