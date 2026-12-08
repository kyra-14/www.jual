export type Language = 'id' | 'en';

export interface LocalizedText {
  id: string;
  en: string;
}

export interface LocalizedList {
  id: string[];
  en: string[];
}

export type ServiceCategoryId = 'landing' | 'company' | 'ecommerce' | 'custom';
