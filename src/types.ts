/**
 * Types definition for The Aston Hannam web presentation
 */

export interface BusinessOverview {
  title: string;
  value: string;
}

export interface PremiumCard {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  details: string[];
  iconName: string; // lucide icon identifier
}

export interface HouseType {
  id: string;
  name: string;
  subName: string;
  areaSupply: string;  // 공급면적
  areaExclusive: string; // 전용면적
  rooms: string;
  features: string[];
  description: string;
  imageUrl: string;
}

export interface LocationFeature {
  title: string;
  category: string;
  distance: string;
  description: string;
}

export interface DevBenefit {
  title: string;
  badge: string;
  description: string;
  timeline: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface InquiryRecord {
  id: string;
  name: string;
  phone: string;
  typePreference: string;
  visitDate: string;
  visitTime: string;
  notes: string;
  createdAt: string;
  status: 'pending' | 'confirmed';
}
