export interface CompanyTypeInfo {
  code: string;
  label: string;
  fullName: string;
  category: 'Private' | 'Public' | 'Government' | 'One Person' | 'Not for Profit' | 'Foreign Subsidiary' | 'Association' | 'Unlimited';
  /** Whether equity listing ('L') is standard/legally permitted for this class */
  canBeListed: boolean;
  /** If true, pairing 'L' with this code is a hard invalid contradiction */
  listingForbidden?: boolean;
  /** Earliest statutory year this class could be incorporated in India */
  minYear?: number;
  /** Legacy alias note */
  aliasFor?: string;
  description: string;
}

export const COMPANY_TYPES: Record<string, CompanyTypeInfo> = {
  PTC: {
    code: 'PTC',
    label: 'Private Limited',
    fullName: 'Private Limited Company',
    category: 'Private',
    canBeListed: false,
    description: 'Shares are privately held and cannot be offered to the general public.',
  },
  PLC: {
    code: 'PLC',
    label: 'Public Limited',
    fullName: 'Public Limited Company',
    category: 'Public',
    canBeListed: true,
    description: 'May offer shares to the public; can be listed (L) or unlisted (U).',
  },
  OPC: {
    code: 'OPC',
    label: 'One Person Company',
    fullName: 'One Person Company (Private)',
    category: 'One Person',
    canBeListed: false,
    listingForbidden: true,
    minYear: 2014,
    description: 'Single member private company introduced on 1 April 2014 under the Companies Act 2013.',
  },
  GOI: {
    code: 'GOI',
    label: 'Central Government',
    fullName: 'Government of India Company',
    category: 'Government',
    canBeListed: true,
    description: 'Company owned or controlled by the Central Government (Union of India).',
  },
  SGC: {
    code: 'SGC',
    label: 'State Government',
    fullName: 'State Government Company',
    category: 'Government',
    canBeListed: true,
    description: 'Company owned or controlled by a State Government in India.',
  },
  NPL: {
    code: 'NPL',
    label: 'Not for Profit (Sec 8)',
    fullName: 'Not for Profit License Company (Section 8)',
    category: 'Not for Profit',
    canBeListed: false,
    description: 'Licensed under Section 8 (formerly Section 25) for charitable, educational, or social objectives. Profits cannot be distributed as dividends.',
  },
  FTC: {
    code: 'FTC',
    label: 'Foreign Subsidiary',
    fullName: 'Subsidiary of a Foreign Company (Private)',
    category: 'Foreign Subsidiary',
    canBeListed: false,
    description: 'Indian private company incorporated as a subsidiary of a foreign body corporate.',
  },
  FLC: {
    code: 'FLC',
    label: 'Financial Lease (Public)',
    fullName: 'Financial Lease Company (Public Limited)',
    category: 'Public',
    canBeListed: true,
    description: 'Specialized MCA public limited classification for financial leasing entities.',
  },
  GAP: {
    code: 'GAP',
    label: 'General Association (Public)',
    fullName: 'General Association Public',
    category: 'Association',
    canBeListed: true,
    description: 'Public association or company limited by guarantee under MCA classification.',
  },
  GAT: {
    code: 'GAT',
    label: 'General Association (Private)',
    fullName: 'General Association Private',
    category: 'Association',
    canBeListed: false,
    description: 'Private association or company limited by guarantee under MCA classification.',
  },
  ULL: {
    code: 'ULL',
    label: 'Unlimited (Public)',
    fullName: 'Public Company with Unlimited Liability',
    category: 'Unlimited',
    canBeListed: true,
    description: 'Rare public company where member liability is not limited by shares or guarantee.',
  },
  ULT: {
    code: 'ULT',
    label: 'Unlimited (Private)',
    fullName: 'Private Company with Unlimited Liability',
    category: 'Unlimited',
    canBeListed: false,
    description: 'Rare private company where member liability is not limited by shares or guarantee.',
  },
  ULC: {
    code: 'ULC',
    label: 'Unlimited (Public, legacy)',
    fullName: 'Public Company with Unlimited Liability (Legacy Alias)',
    category: 'Unlimited',
    canBeListed: true,
    aliasFor: 'ULL',
    description: 'Occasionally seen alias in older references; standard MCA classification uses ULL for public unlimited companies.',
  },
};

export const COMPANY_TYPE_LIST = Object.values(COMPANY_TYPES);
