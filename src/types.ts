export type AuthMode = 'login' | 'register' | 'forgot' | 'reset-code' | 'new-password' | 'mfa';

export interface User {
  id: string;
  email: string;
  username?: string;
  name: string;
  companyName: string;
  accountType: 'client' | 'distributor' | 'partner' | 'admin';
  phone?: string;
  taxId?: string;
  mfaEnabled: boolean;
  avatarUrl?: string;
  joinedDate: string;
  lastLogin?: string;
  status?: 'active' | 'suspended';
  division?: string;
}

export interface ChemicalProduct {
  id: string;
  name: string;
  formula: string;
  casNumber: string;
  category: 'Solvents' | 'Polymers' | 'Agrochemicals' | 'Reagents' | 'Additives' | 'Specialty';
  purity: string;
  grade: 'Technical' | 'USP Grade' | 'HPLC Grade' | 'Industrial';
  hazardClass: string;
  ghsSymbols: string[];
  description: string;
  applications: string[];
  packaging: string[];
  stockStatus: 'In Stock' | 'Custom Synthesis' | 'Limited Stock';
  sdsUrl: string;
}

export interface SDSDocument {
  id: string;
  productName: string;
  casNumber: string;
  revisionDate: string;
  ghsPictograms: string[];
  signalWord: 'DANGER' | 'WARNING' | 'NONE';
  hazardStatements: string[];
  precautionaryStatements: string[];
  firstAid: {
    inhalation: string;
    skin: string;
    eyes: string;
    ingestion: string;
  };
}

export interface QuoteRequest {
  id: string;
  chemicalName: string;
  quantity: string;
  purityRequired: string;
  deliveryDate: string;
  status: 'Pending' | 'Under Review' | 'Quote Ready' | 'Approved';
  requestDate: string;
  notes?: string;
}

export interface OrderItem {
  id: string;
  orderNumber: string;
  productName: string;
  batchNumber: string;
  quantity: string;
  orderDate: string;
  status: 'Processing' | 'In Transit' | 'Quality Check' | 'Delivered';
  eta: string;
  trackingNumber: string;
  coaAvailable: boolean;
}

export interface SecurityLog {
  id: string;
  event: string;
  timestamp: string;
  ipAddress: string;
  device: string;
}
