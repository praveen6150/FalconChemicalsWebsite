import { ChemicalProduct, SDSDocument, OrderItem, QuoteRequest } from '../types';

export const INITIAL_PRODUCTS: ChemicalProduct[] = [
  {
    id: 'chem-001',
    name: 'FalconSolv™ High Purity Acetonitrile',
    formula: 'CH₃CN',
    casNumber: '75-05-8',
    category: 'Solvents',
    purity: '99.9% HPLC Grade',
    grade: 'HPLC Grade',
    hazardClass: 'Flammable Liquid - Category 2',
    ghsSymbols: ['Flammable', 'Toxic', 'Health Hazard'],
    description: 'Ultra-pure spectrophotometric grade solvent engineered for analytical chromatography, pharmaceutical crystallization, and precise organic synthesis.',
    applications: ['Pharmaceutical Manufacturing', 'HPLC Analysis', 'Peptide Synthesis', 'Battery Electrolyte Processing'],
    packaging: ['200L Drum', '1000L IBC Tote', 'Isotank Bulk'],
    stockStatus: 'In Stock',
    sdsUrl: '#sds-75-05-8'
  },
  {
    id: 'chem-002',
    name: 'FalconPoly™ Ultra High Molecular Polyethylene Additive',
    formula: '(C₂H₄)ₙ',
    casNumber: '9002-88-4',
    category: 'Polymers',
    purity: '99.5% Industrial',
    grade: 'Industrial',
    hazardClass: 'Combustible Dust',
    ghsSymbols: ['Warning'],
    description: 'High-density polymeric friction modifier designed for extreme pressure industrial coatings, automotive thermoplastics, and aerospace composite matrixes.',
    applications: ['Heavy Machinery Components', 'Low-Friction Bearings', 'High-Durability Coatings'],
    packaging: ['25kg Multi-Wall Bags', '500kg Super Sacks'],
    stockStatus: 'In Stock',
    sdsUrl: '#sds-9002-88-4'
  },
  {
    id: 'chem-003',
    name: 'FalconGuard™ Fluorosurfactant Pro-88',
    formula: 'Proprietary Specialty C8-Free Fluoropolymer',
    casNumber: '375-85-9',
    category: 'Additives',
    purity: '98.8% Active',
    grade: 'Technical',
    hazardClass: 'Skin Irritant - Category 2',
    ghsSymbols: ['Irritant', 'Environmental Hazard'],
    description: 'Next-generation eco-compliant aqueous film-forming suppressant and wetting agent engineered to deliver surface tension reduction under high salinity.',
    applications: ['Fire Suppression Foams', 'Precision Coating Leveling', 'Industrial Cleaning Formulations'],
    packaging: ['20L Pail', '208L Steel Drum'],
    stockStatus: 'In Stock',
    sdsUrl: '#sds-375-85-9'
  },
  {
    id: 'chem-004',
    name: 'FalconAgro™ Nitro-Zinc MicroChelate X5',
    formula: 'Zn-EDTA Complex + Organic Nitrogen',
    casNumber: '14025-21-9',
    category: 'Agrochemicals',
    purity: '15.0% Elemental Zn',
    grade: 'USP Grade',
    hazardClass: 'Non-Hazardous under GHS',
    ghsSymbols: [],
    description: 'Highly bioavailable micronutrient chelate formulated for immediate plant uptake, preventing chlorophyll chlorosis in high-yield commercial crops.',
    applications: ['Commercial Foliar Spray', 'Hydroponic Nutrient Fortification', 'Soil Amendment'],
    packaging: ['10kg Box', '1000kg IBC Fluid Tote'],
    stockStatus: 'In Stock',
    sdsUrl: '#sds-14025-21-9'
  },
  {
    id: 'chem-005',
    name: 'FalconReagent™ Ultra-Pure Anhydrous Dimethylformamide (DMF)',
    formula: 'C₃H₇NO',
    casNumber: '68-12-2',
    category: 'Reagents',
    purity: '99.98% Anhydrous',
    grade: 'HPLC Grade',
    hazardClass: 'Reproductive Toxicity - Category 1B',
    ghsSymbols: ['Health Hazard', 'Flammable', 'Toxic'],
    description: 'Water-free dipolar aprotic solvent required for peptide coupling reactions, synthetic fiber extrusion, and advanced solar cell perovskite coating.',
    applications: ['Pharma API Synthesis', 'Perovskite Photovoltaics', 'Carbon Nanotube Processing'],
    packaging: ['4L Glass Bottles', '200L Stainless Steel Drum'],
    stockStatus: 'Custom Synthesis',
    sdsUrl: '#sds-68-12-2'
  },
  {
    id: 'chem-006',
    name: 'FalconCatalyst™ Platinum-Carbon Catalyst Matrix (5% Pt)',
    formula: 'Pt/C Supported Matrix',
    casNumber: '7440-06-4',
    category: 'Specialty',
    purity: '5.0% Pt Metal Basis',
    grade: 'Technical',
    hazardClass: 'Self-Heating Solid - Category 2',
    ghsSymbols: ['Flammable', 'Health Hazard'],
    description: 'High surface area heterogeneous catalytic media optimized for hydrogenations, fuel cell electrode assemblies, and fine chemical reduction pathways.',
    applications: ['Fuel Cell Electrodes', 'Fine Chemical Hydrogenation', 'Pharmaceutical Intermediates'],
    packaging: ['1kg Hermetic Container', '5kg Stainless Cylinder'],
    stockStatus: 'Limited Stock',
    sdsUrl: '#sds-7440-06-4'
  }
];

export const MOCK_SDS_LIST: SDSDocument[] = [
  {
    id: 'sds-75-05-8',
    productName: 'FalconSolv™ High Purity Acetonitrile',
    casNumber: '75-05-8',
    revisionDate: '2026-01-15',
    ghsPictograms: ['🔥 Flammable', '☠️ Toxic', '⚠️ Health Hazard'],
    signalWord: 'DANGER',
    hazardStatements: [
      'H225: Highly flammable liquid and vapor.',
      'H302 + H312 + H332: Harmful if swallowed, in contact with skin or if inhaled.',
      'H319: Causes serious eye irritation.'
    ],
    precautionaryStatements: [
      'P210: Keep away from heat, hot surfaces, sparks, open flames and other ignition sources. No smoking.',
      'P280: Wear protective gloves/protective clothing/eye protection/face protection.',
      'P305 + P351 + P338: IF IN EYES: Rinse cautiously with water for several minutes.'
    ],
    firstAid: {
      inhalation: 'Move victim to fresh air. If not breathing, give artificial respiration. Administer oxygen if breathing is difficult. Seek immediate medical attention.',
      skin: 'Immediately flush skin with plenty of water for at least 15 minutes while removing contaminated clothing. Wash before reuse.',
      eyes: 'Immediately flush eyes with running water for at least 15 minutes, holding eyelids open. Consult an ophthalmologist immediately.',
      ingestion: 'Never give anything by mouth to an unconscious person. Do NOT induce vomiting without medical advice. Rinse mouth with water.'
    }
  },
  {
    id: 'sds-68-12-2',
    productName: 'FalconReagent™ Ultra-Pure Anhydrous Dimethylformamide (DMF)',
    casNumber: '68-12-2',
    revisionDate: '2026-03-02',
    ghsPictograms: ['⚠️ Health Hazard', '🔥 Flammable', '☠️ Toxic'],
    signalWord: 'DANGER',
    hazardStatements: [
      'H226: Flammable liquid and vapor.',
      'H312 + H332: Harmful in contact with skin or if inhaled.',
      'H360D: May damage the unborn child.'
    ],
    precautionaryStatements: [
      'P201: Obtain special instructions before use.',
      'P202: Do not handle until all safety precautions have been read and understood.',
      'P280: Wear protective gloves/clothing and eye protection.'
    ],
    firstAid: {
      inhalation: 'Remove subject to fresh air immediately. Get prompt medical care.',
      skin: 'Wash thoroughly with soap and copious water. Remove soaked apparel.',
      eyes: 'Rinse eyes thoroughly with eye wash solution for 20 minutes.',
      ingestion: 'Rinse mouth thoroughly. Call Poison Control Center immediately.'
    }
  }
];

export const MOCK_ORDERS: OrderItem[] = [
  {
    id: 'ord-1094',
    orderNumber: 'FAL-2026-8819',
    productName: 'FalconSolv™ High Purity Acetonitrile (1000L IBC)',
    batchNumber: 'BT-2026-ACN-0442',
    quantity: '2,000 Liters (2 Totes)',
    orderDate: '2026-08-01',
    status: 'In Transit',
    eta: '2026-08-16',
    trackingNumber: 'CHEM-EXPRESS-9948201',
    coaAvailable: true
  },
  {
    id: 'ord-1082',
    orderNumber: 'FAL-2026-7731',
    productName: 'FalconGuard™ Fluorosurfactant Pro-88',
    batchNumber: 'BT-2026-FGS-9910',
    quantity: '408 Liters (2 Drums)',
    orderDate: '2026-07-14',
    status: 'Delivered',
    eta: '2026-07-20',
    trackingNumber: 'CHEM-EXPRESS-8820194',
    coaAvailable: true
  },
  {
    id: 'ord-1070',
    orderNumber: 'FAL-2026-6210',
    productName: 'FalconPoly™ Ultra High Molecular Polyethylene Additive',
    batchNumber: 'BT-2026-PE-1029',
    quantity: '1,000 kg (2 Super Sacks)',
    orderDate: '2026-06-28',
    status: 'Delivered',
    eta: '2026-07-04',
    trackingNumber: 'FREIGHT-USA-4410928',
    coaAvailable: true
  }
];

export const MOCK_QUOTES: QuoteRequest[] = [
  {
    id: 'q-901',
    chemicalName: 'Custom Fluorinated Intermediate C12-A',
    quantity: '500 kg',
    purityRequired: '≥ 99.5% Custom Synthesis',
    deliveryDate: '2026-09-30',
    status: 'Under Review',
    requestDate: '2026-08-10',
    notes: 'Requires inert gas packaging under dry argon.'
  },
  {
    id: 'q-884',
    chemicalName: 'FalconSolv™ Acetonitrile Bulk Isotank',
    quantity: '24,000 Liters',
    purityRequired: '99.9% HPLC Grade',
    deliveryDate: '2026-09-15',
    status: 'Quote Ready',
    requestDate: '2026-08-05',
    notes: 'Delivery to Houston Terminal Hub Dock 4.'
  }
];

export const DEMO_ACCOUNTS = [
  {
    email: 'admin@falconchemicals.com',
    username: 'admin_falcon',
    password: 'AdminPassword123!',
    name: 'Sarah Jenkins (Chief Admin)',
    companyName: 'Falcon Chemicals LLC HQ',
    accountType: 'admin' as const,
    taxId: 'US-90001001',
    phone: '+1 (800) 555-0100',
    mfaEnabled: true,
    lastLogin: '2026-08-13 00:15:02',
    status: 'active' as const,
    division: 'UAE & Global HQ',
    joinedDate: '2025-01-01'
  },
  {
    email: 'client@industrial-chem.com',
    username: 'evelyn_pharma',
    password: 'Password123!',
    name: 'Dr. Evelyn Vance',
    companyName: 'Apex BioPharma Solutions',
    accountType: 'client' as const,
    taxId: 'US-994820192',
    phone: '+1 (800) 555-0199',
    mfaEnabled: false,
    lastLogin: '2026-08-12 18:42:10',
    status: 'active' as const,
    division: 'USA Division',
    joinedDate: '2026-02-10'
  },
  {
    email: 'distributor@globalchem.org',
    username: 'marcus_logistics',
    password: 'Password123!',
    name: 'Marcus Sterling',
    companyName: 'Global Chemical Logistics Corp',
    accountType: 'distributor' as const,
    taxId: 'US-881029381',
    phone: '+1 (888) 442-8810',
    mfaEnabled: true,
    lastLogin: '2026-08-11 11:20:45',
    status: 'active' as const,
    division: 'Middle East & GCC',
    joinedDate: '2026-03-15'
  },
  {
    email: 'uae.procurement@falconchemicals.ae',
    username: 'tariq_jebelali',
    password: 'Password123!',
    name: 'Tariq Al-Mansoor',
    companyName: 'Jebel Ali Industrial Supplies',
    accountType: 'client' as const,
    taxId: 'AE-TRN-1002938',
    phone: '+971 4 881 5500',
    mfaEnabled: false,
    lastLogin: '2026-08-10 09:14:30',
    status: 'active' as const,
    division: 'Falcon UAE (Jebel Ali)',
    joinedDate: '2026-04-01'
  },
  {
    email: 'rd.partner@falconchem.com',
    username: 'aris_rd',
    password: 'Password123!',
    name: 'Dr. Aris Thorne',
    companyName: 'Falcon Advanced R&D Lab',
    accountType: 'partner' as const,
    taxId: 'US-771928301',
    phone: '+1 (800) 412-9000',
    mfaEnabled: false,
    lastLogin: '2026-08-08 14:05:00',
    status: 'active' as const,
    division: 'Specialty Synthetics',
    joinedDate: '2026-01-20'
  }
];

export const COMPANY_STATS = [
  { label: 'Global Shipments Delivered', value: '45,000+', change: '+18% YoY' },
  { label: 'Chemical Products & Blends', value: '1,200+', change: 'ISO 9001:2015' },
  { label: 'On-Time REACH Compliance', value: '99.98%', change: 'Zero Defect Policy' },
  { label: '24/7 CHEMTREC Support', value: 'Active', change: 'Global Network' }
];
