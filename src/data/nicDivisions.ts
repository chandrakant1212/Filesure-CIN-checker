/**
 * 2-digit National Industrial Classification (NIC) division lookups.
 * MCA retains the edition active at incorporation, so NIC 2004 and NIC 2008
 * assign very different meanings to codes such as 45, 50-52, 62, 65, and 72.
 */

export const NIC_2008_DIVISIONS: Record<string, string> = {
  '01': 'Crop and animal production, hunting',
  '02': 'Forestry and logging',
  '03': 'Fishing and aquaculture',
  '05': 'Mining of coal and lignite',
  '06': 'Extraction of crude petroleum and natural gas',
  '07': 'Mining of metal ores',
  '08': 'Other mining and quarrying',
  '09': 'Mining support service activities',
  '10': 'Manufacture of food products',
  '11': 'Manufacture of beverages',
  '12': 'Manufacture of tobacco products',
  '13': 'Manufacture of textiles',
  '14': 'Manufacture of wearing apparel',
  '15': 'Manufacture of leather and related products',
  '16': 'Manufacture of wood and cork products',
  '17': 'Manufacture of paper and paper products',
  '18': 'Printing and reproduction of recorded media',
  '19': 'Manufacture of coke and refined petroleum',
  '20': 'Manufacture of chemicals and chemical products',
  '21': 'Manufacture of pharmaceuticals and botanical products',
  '22': 'Manufacture of rubber and plastics products',
  '23': 'Manufacture of non metallic mineral products',
  '24': 'Manufacture of basic metals',
  '25': 'Manufacture of fabricated metal products',
  '26': 'Manufacture of computer, electronic and optical products',
  '27': 'Manufacture of electrical equipment',
  '28': 'Manufacture of machinery and equipment',
  '29': 'Manufacture of motor vehicles and trailers',
  '30': 'Manufacture of other transport equipment',
  '31': 'Manufacture of furniture',
  '32': 'Other manufacturing',
  '33': 'Repair and installation of machinery and equipment',
  '35': 'Electricity, gas, steam and air conditioning supply',
  '36': 'Water collection, treatment and supply',
  '37': 'Sewerage',
  '38': 'Waste collection, treatment and recycling',
  '39': 'Remediation and waste management services',
  '41': 'Construction of buildings',
  '42': 'Civil engineering',
  '43': 'Specialized construction activities',
  '45': 'Wholesale and retail trade and repair of motor vehicles',
  '46': 'Wholesale trade, except motor vehicles',
  '47': 'Retail trade, except motor vehicles',
  '49': 'Land transport and transport via pipelines',
  '50': 'Water transport',
  '51': 'Air transport',
  '52': 'Warehousing and support activities for transport',
  '53': 'Postal and courier activities',
  '55': 'Accommodation (hotels and lodging)',
  '56': 'Food and beverage service activities',
  '58': 'Publishing activities',
  '59': 'Motion picture, video, television and music',
  '60': 'Programming and broadcasting activities',
  '61': 'Telecommunications',
  '62': 'Computer programming, consultancy and IT services',
  '63': 'Information service activities',
  '64': 'Financial service activities, except insurance',
  '65': 'Insurance, reinsurance and pension funding',
  '66': 'Other financial and insurance auxiliary activities',
  '68': 'Real estate activities',
  '69': 'Legal and accounting activities',
  '70': 'Head offices and management consultancy',
  '71': 'Architecture, engineering and technical testing',
  '72': 'Scientific research and development',
  '73': 'Advertising and market research',
  '74': 'Other professional, scientific and technical activities',
  '75': 'Veterinary activities',
  '77': 'Rental and leasing activities',
  '78': 'Employment activities',
  '79': 'Travel agency and tour operator activities',
  '80': 'Security and investigation activities',
  '81': 'Services to buildings and landscape activities',
  '82': 'Office administrative and business support',
  '84': 'Public administration and defence',
  '85': 'Education',
  '86': 'Human health activities',
  '87': 'Residential care activities',
  '88': 'Social work without accommodation',
  '90': 'Creative, arts and entertainment activities',
  '91': 'Libraries, archives and museums',
  '92': 'Gambling and betting activities',
  '93': 'Sports, amusement and recreation',
  '94': 'Activities of membership organizations',
  '95': 'Repair of computers and household goods',
  '96': 'Other personal service activities',
  '97': 'Households as employers of domestic personnel',
  '98': 'Goods and services by households for own use',
  '99': 'Extraterritorial organizations and bodies',
};

export const NIC_2004_DIVISIONS: Record<string, string> = {
  '01': 'Agriculture, hunting and related services',
  '02': 'Forestry, logging and related services',
  '05': 'Fishing, aquaculture and hatcheries',
  '10': 'Mining of coal and lignite',
  '11': 'Extraction of crude petroleum and natural gas',
  '12': 'Mining of uranium and thorium ores',
  '13': 'Mining of metal ores',
  '14': 'Other mining and quarrying',
  '15': 'Manufacture of food products and beverages',
  '16': 'Manufacture of tobacco products',
  '17': 'Manufacture of textiles',
  '18': 'Manufacture of wearing apparel and fur',
  '19': 'Leather tanning, footwear and luggage',
  '20': 'Manufacture of wood and cork products',
  '21': 'Manufacture of paper and paper products',
  '22': 'Publishing, printing and recorded media',
  '23': 'Manufacture of coke and refined petroleum',
  '24': 'Manufacture of chemicals and chemical products',
  '25': 'Manufacture of rubber and plastics products',
  '26': 'Manufacture of non metallic mineral products',
  '27': 'Manufacture of basic metals',
  '28': 'Manufacture of fabricated metal products',
  '29': 'Manufacture of machinery and equipment',
  '30': 'Office, accounting and computing machinery',
  '31': 'Electrical machinery and apparatus',
  '32': 'Radio, television and communication equipment',
  '33': 'Medical, precision and optical instruments',
  '34': 'Manufacture of motor vehicles and trailers',
  '35': 'Manufacture of other transport equipment',
  '36': 'Manufacture of furniture and other items',
  '37': 'Recycling',
  '40': 'Electricity, gas, steam and hot water supply',
  '41': 'Collection, purification and distribution of water',
  '45': 'Construction',
  '50': 'Sale and repair of motor vehicles and fuel',
  '51': 'Wholesale trade and commission trade',
  '52': 'Retail trade and repair of household goods',
  '55': 'Hotels and restaurants',
  '60': 'Land transport and pipelines',
  '61': 'Water transport',
  '62': 'Air transport',
  '63': 'Transport support and travel agencies',
  '64': 'Post and telecommunications',
  '65': 'Financial intermediation (banking and credit)',
  '66': 'Insurance and pension funding',
  '67': 'Activities auxiliary to financial intermediation',
  '70': 'Real estate activities',
  '71': 'Renting of machinery and personal goods',
  '72': 'Computer and related IT activities',
  '73': 'Research and development',
  '74': 'Other business activities (legal, consulting, ads)',
  '75': 'Public administration and defence',
  '80': 'Education',
  '85': 'Health and social work',
  '90': 'Sewage, refuse disposal and sanitation',
  '91': 'Activities of membership organizations',
  '92': 'Recreational, cultural and sporting activities',
  '93': 'Other service activities',
  '95': 'Activities of private households as employers',
  '99': 'Extraterritorial organizations and bodies',
};

export interface NicDecoded {
  code: string;
  division: string;
  edition: 'NIC 2004' | 'NIC 2008' | 'NIC 2004 / 2008' | 'Placeholder';
  description: string;
  alternateNote?: string;
}

export function decodeNicCode(fiveDigitCode: string, year: number | null): NicDecoded {
  if (fiveDigitCode === '00000') {
    return {
      code: fiveDigitCode,
      division: '00',
      edition: 'Placeholder',
      description: 'Placeholder or unclassified industry code',
      alternateNote: 'All zeros rarely correspond to a genuine principal business activity.',
    };
  }

  const division = fiveDigitCode.slice(0, 2);
  const d2004 = NIC_2004_DIVISIONS[division];
  const d2008 = NIC_2008_DIVISIONS[division];

  if (year !== null && year < 2008) {
    return {
      code: fiveDigitCode,
      division,
      edition: 'NIC 2004',
      description: d2004 ?? d2008 ?? `Division ${division} (unlisted in NIC 2004 lookup)`,
      alternateNote:
        d2004 && d2008 && d2004 !== d2008
          ? `Under NIC 2008 (newer companies), division ${division} means ${d2008}.`
          : undefined,
    };
  }

  if (year !== null && year >= 2008 && year <= 2015) {
    if (d2004 && d2008 && d2004 !== d2008) {
      return {
        code: fiveDigitCode,
        division,
        edition: 'NIC 2004 / 2008',
        description: `${d2004} (NIC 2004) or ${d2008} (NIC 2008)`,
        alternateNote:
          'Companies incorporated between 2008 and 2015 may carry either NIC 2004 or NIC 2008 depending on the filing form active at registration.',
      };
    }
    return {
      code: fiveDigitCode,
      division,
      edition: 'NIC 2004 / 2008',
      description: d2008 ?? d2004 ?? `Division ${division} (unlisted in division lookup)`,
    };
  }

  return {
    code: fiveDigitCode,
    division,
    edition: 'NIC 2008',
    description: d2008 ?? d2004 ?? `Division ${division} (unlisted in NIC 2008 lookup)`,
    alternateNote:
      d2004 && d2008 && d2004 !== d2008
        ? `Under NIC 2004 (older companies), division ${division} meant ${d2004}.`
        : undefined,
  };
}

export const NOTABLE_NIC_SHIFTS = [
  { division: '62', nic2004: 'Air transport', nic2008: 'Computer programming and IT services' },
  { division: '72', nic2004: 'Computer and related IT activities', nic2008: 'Scientific research and development' },
  { division: '45', nic2004: 'Construction', nic2008: 'Motor vehicle trade and repair' },
  { division: '50', nic2004: 'Motor vehicle trade and fuel', nic2008: 'Water transport' },
  { division: '51', nic2004: 'Wholesale trade', nic2008: 'Air transport' },
  { division: '52', nic2004: 'Retail trade', nic2008: 'Warehousing and transport support' },
  { division: '65', nic2004: 'Banking and credit intermediation', nic2008: 'Insurance and pension funding' },
  { division: '74', nic2004: 'Other business activities (broad)', nic2008: 'Other professional and technical activities' },
];
