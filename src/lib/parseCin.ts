import { COMPANY_TYPES } from '../data/companyTypes';
import { decodeNicCode } from '../data/nicDivisions';
import { COMMON_INVALID_STATE_HINTS, STATE_CODES } from '../data/stateCodes';
import type { DiagnosticMessage, IdentifierSegment, ParsedResult } from './types';

export const MIN_INCORPORATION_YEAR = 1850;

function hasOorIForDigits(value: string): boolean {
  return /[OI]/.test(value);
}

function suggestDigitRepair(value: string): string {
  return value.replace(/O/g, '0').replace(/I/g, '1');
}

function buildLengthErrorResult(
  base: { lineNumber: number; rawInput: string; normalized: string; normalizations: string[] },
  compact: string,
  hasInternalSeparators: boolean
): ParsedResult {
  const diagnostics: DiagnosticMessage[] = [];
  let suggestedFix: string | null = null;
  let fixReason: string | null = null;

  if (hasInternalSeparators) {
    diagnostics.push({
      message: 'CIN values must not contain spaces, hyphens, or underscores.',
      severity: 'error',
    });
    if (compact.length === 21 && /^[LU]\d{5}[A-Z]{2}\d{4}[A-Z]{3}\d{6}$/.test(compact)) {
      suggestedFix = compact;
      fixReason = 'Remove extra separators inside the CIN';
    }
  }

  diagnostics.push({
    message: `Expected 21 characters for a CIN, received ${base.normalized.length}.`,
    severity: 'error',
  });

  if (base.normalized.length === 20 && /^[LU]\d{5}[A-Z]{2}\d{4}[A-Z]{3}\d{5}$/.test(base.normalized)) {
    const padded = `${base.normalized.slice(0, 15)}0${base.normalized.slice(15)}`;
    suggestedFix = padded;
    fixReason = 'Missing leading zero in the 6 digit RoC registration number';
    diagnostics.push({
      message: 'The final RoC registration number has 5 digits instead of 6 (likely dropped leading zero in Excel).',
      severity: 'error',
    });
  } else if (base.normalized.length === 22 && hasOorIForDigits(base.normalized)) {
    diagnostics.push({
      message: 'Check for an extra character or a letter O or I typed in place of digits 0 or 1.',
      severity: 'error',
    });
  }

  return {
    lineNumber: base.lineNumber,
    rawInput: base.rawInput,
    normalized: base.normalized,
    normalizations: base.normalizations,
    status: 'invalid',
    entityKind: 'company',
    entityLabel: 'Company (CIN format error)',
    listingStatus: 'Unknown',
    stateCode: null,
    stateName: 'Unknown',
    rocOffice: null,
    incorporationYear: null,
    companyTypeCode: null,
    companyTypeLabel: 'Unknown',
    industryCode: null,
    industryEdition: null,
    industryDescription: 'Unavailable due to invalid length',
    registrationNumber: null,
    segments: [
      {
        id: 'raw',
        label: 'Length mismatch',
        value: base.normalized,
        start: 0,
        end: base.normalized.length,
        state: 'error',
        meaning: `${base.normalized.length} of 21 characters`,
        detail: 'A standard Indian CIN contains exactly 21 alphanumeric characters with no spaces or hyphens.',
      },
    ],
    diagnostics,
    suggestedFix,
    fixReason,
    duplicateOfLine: null,
  };
}

export function parseCin(
  base: { lineNumber: number; rawInput: string; normalized: string; normalizations: string[] },
  currentYear: number = new Date().getFullYear()
): ParsedResult {
  const value = base.normalized;
  const compact = value.replace(/[\s\-_]/g, '');
  const hasInternalSeparators = compact !== value;

  if (value.length !== 21 || hasInternalSeparators) {
    return buildLengthErrorResult(base, compact, hasInternalSeparators);
  }

  const listingChar = value.slice(0, 1);
  const industryPart = value.slice(1, 6);
  const statePart = value.slice(6, 8);
  const yearPart = value.slice(8, 12);
  const typePart = value.slice(12, 15);
  const regPart = value.slice(15, 21);

  const diagnostics: DiagnosticMessage[] = [];
  const segments: IdentifierSegment[] = [];
  let suggestedFix: string | null = null;
  let fixReason: string | null = null;

  // Attempt conservative O/0 and I/1 numeric repair suggestion
  const repairedIndustry = suggestDigitRepair(industryPart);
  const repairedYear = suggestDigitRepair(yearPart);
  const repairedReg = suggestDigitRepair(regPart);
  const hadDigitLookalike =
    repairedIndustry !== industryPart ||
    repairedYear !== yearPart ||
    repairedReg !== regPart;

  // 1. Listing status (pos 1)
  let listingStatus = 'Unknown';
  let listingState: 'ok' | 'warning' | 'error' = 'ok';
  let listingDetail: string | undefined;

  if (listingChar === 'L') {
    listingStatus = 'Listed';
    listingDetail = 'Listed on a recognized Indian stock exchange.';
  } else if (listingChar === 'U') {
    listingStatus = 'Unlisted';
    listingDetail = 'Not listed on a stock exchange.';
  } else {
    listingState = 'error';
    listingStatus = `Invalid (${listingChar})`;
    diagnostics.push({
      segment: 'Listing status (pos 1)',
      message: `Expected L (Listed) or U (Unlisted) at position 1, found "${listingChar}".`,
      severity: 'error',
    });
  }

  segments.push({
    id: 'listing',
    label: 'Listing',
    value: listingChar,
    start: 0,
    end: 1,
    state: listingState,
    meaning: listingStatus,
    detail: listingDetail,
  });

  // 2. Industry / NIC code (pos 2-6)
  let industryState: 'ok' | 'warning' | 'error' = 'ok';
  let industryDescription = 'Unknown';
  let industryEdition: string | null = null;
  let industryDetail: string | undefined;

  // Parse year provisionally to inform NIC edition lookup
  const yearIsDigits = /^\d{4}$/.test(yearPart);
  const parsedYear = yearIsDigits ? Number(yearPart) : null;

  if (!/^\d{5}$/.test(industryPart)) {
    industryState = 'error';
    industryDescription = 'Invalid industry code';
    diagnostics.push({
      segment: 'Industry code (pos 2 to 6)',
      message: `Industry code must be 5 digits, found "${industryPart}".${
        repairedIndustry !== industryPart ? ` Did you mean ${repairedIndustry}?` : ''
      }`,
      severity: 'error',
    });
  } else {
    const nic = decodeNicCode(industryPart, parsedYear);
    industryEdition = nic.edition;
    industryDescription = nic.description;
    industryDetail = nic.alternateNote;
    if (industryPart === '00000') {
      industryState = 'warning';
      diagnostics.push({
        segment: 'Industry code (pos 2 to 6)',
        message: 'NIC code 00000 is a placeholder or unclassified activity code; verify against MCA master data.',
        severity: 'warning',
      });
    }
  }

  segments.push({
    id: 'industry',
    label: 'Industry (NIC)',
    value: industryPart,
    start: 1,
    end: 6,
    state: industryState,
    meaning: industryEdition ? `${industryEdition} div ${industryPart.slice(0, 2)}` : 'Invalid NIC',
    detail: industryDetail ? `${industryDescription}. ${industryDetail}` : industryDescription,
  });

  // 3. State / RoC jurisdiction code (pos 7-8)
  const stateInfo = STATE_CODES[statePart];
  let stateName = `Unknown (${statePart})`;
  let rocOffice: string | null = null;
  let stateSegState: 'ok' | 'warning' | 'error' = 'ok';
  let stateDetail: string | undefined;

  if (!/^[A-Z]{2}$/.test(statePart)) {
    stateSegState = 'error';
    diagnostics.push({
      segment: 'State code (pos 7 to 8)',
      message: `State code must be 2 letters, found "${statePart}".`,
      severity: 'error',
    });
  } else if (!stateInfo) {
    stateSegState = 'error';
    const hint = COMMON_INVALID_STATE_HINTS[statePart];
    diagnostics.push({
      segment: 'State code (pos 7 to 8)',
      message: hint
        ? `"${statePart}" is not a valid MCA state code. ${hint}`
        : `"${statePart}" is not a recognized Indian state, UT, or RoC code.`,
      severity: 'error',
    });
  } else {
    stateName = stateInfo.state;
    rocOffice = stateInfo.roc;
    stateDetail = stateInfo.note;

    if (stateInfo.status === 'legacy') {
      stateSegState = 'warning';
      const replacement = stateInfo.replacedBy ? ` Current code is ${stateInfo.replacedBy}.` : '';
      diagnostics.push({
        segment: 'State code (pos 7 to 8)',
        message: `"${statePart}" is a legacy or alternate code for ${stateInfo.state}.${replacement}`,
        severity: 'warning',
      });
    } else if (stateInfo.introducedYear && parsedYear !== null && parsedYear < stateInfo.introducedYear) {
      stateSegState = 'warning';
      diagnostics.push({
        segment: 'State code (pos 7 to 8)',
        message: `Code "${statePart}" (${stateInfo.roc}) was introduced in ${stateInfo.introducedYear}, which is after year ${parsedYear}.`,
        severity: 'warning',
      });
    }
  }

  segments.push({
    id: 'state',
    label: 'State / RoC',
    value: statePart,
    start: 6,
    end: 8,
    state: stateSegState,
    meaning: stateInfo ? stateInfo.state : 'Invalid code',
    detail: stateInfo
      ? stateDetail
        ? `${stateInfo.roc}. ${stateDetail}`
        : stateInfo.roc
      : undefined,
  });

  // 4. Year of incorporation (pos 9-12)
  let yearState: 'ok' | 'warning' | 'error' = 'ok';
  let yearMeaning = 'Invalid year';
  let yearDetail: string | undefined;

  if (!yearIsDigits || parsedYear === null) {
    yearState = 'error';
    diagnostics.push({
      segment: 'Year (pos 9 to 12)',
      message: `Year of incorporation must be 4 digits, found "${yearPart}".${
        repairedYear !== yearPart ? ` Did you mean ${repairedYear}?` : ''
      }`,
      severity: 'error',
    });
  } else if (parsedYear < MIN_INCORPORATION_YEAR) {
    yearState = 'error';
    yearMeaning = `Year ${parsedYear}`;
    diagnostics.push({
      segment: 'Year (pos 9 to 12)',
      message: `Incorporation year ${parsedYear} predates Indian corporate registration (minimum accepted year is ${MIN_INCORPORATION_YEAR}).`,
      severity: 'error',
    });
  } else if (parsedYear > currentYear) {
    yearState = 'error';
    yearMeaning = `Future year ${parsedYear}`;
    diagnostics.push({
      segment: 'Year (pos 9 to 12)',
      message: `Incorporation year ${parsedYear} is in the future (current year is ${currentYear}).`,
      severity: 'error',
    });
  } else {
    const age = currentYear - parsedYear;
    yearMeaning = String(parsedYear);
    yearDetail = age === 0 ? 'Incorporated this year.' : `${age} ${age === 1 ? 'year' : 'years'} old.`;
    if (parsedYear < 1956) {
      yearDetail += ' Pre Companies Act 1956 legacy incorporation.';
    }
  }

  segments.push({
    id: 'year',
    label: 'Year',
    value: yearPart,
    start: 8,
    end: 12,
    state: yearState,
    meaning: yearMeaning,
    detail: yearDetail,
  });

  // 5. Company type / ownership code (pos 13-15)
  const typeInfo = COMPANY_TYPES[typePart];
  let typeState: 'ok' | 'warning' | 'error' = 'ok';
  let companyTypeLabel = `Unknown (${typePart})`;
  let typeDetail: string | undefined;

  if (!/^[A-Z]{3}$/.test(typePart)) {
    typeState = 'error';
    diagnostics.push({
      segment: 'Company type (pos 13 to 15)',
      message: `Company type must be 3 letters, found "${typePart}".`,
      severity: 'error',
    });
  } else if (!typeInfo) {
    typeState = 'error';
    diagnostics.push({
      segment: 'Company type (pos 13 to 15)',
      message: `"${typePart}" is not a recognized MCA company classification code.`,
      severity: 'error',
    });
  } else {
    companyTypeLabel = typeInfo.label;
    typeDetail = typeInfo.description;

    // Strict OPC statutory year check (Companies Act 2013 took effect 1 April 2014)
    if (typeInfo.minYear && parsedYear !== null && parsedYear >= MIN_INCORPORATION_YEAR && parsedYear < typeInfo.minYear) {
      typeState = 'error';
      diagnostics.push({
        segment: 'Company type (pos 13 to 15)',
        message: `Strict review failed: OPC was introduced on 1 April 2014 under the Companies Act 2013, so incorporation year ${parsedYear} is not valid for an OPC.`,
        severity: 'error',
      });
    }

    // Legacy alias check (e.g. ULC -> ULL)
    if (typeInfo.aliasFor) {
      if (typeState === 'ok') typeState = 'warning';
      diagnostics.push({
        segment: 'Company type (pos 13 to 15)',
        message: `"${typePart}" is a rare legacy alias. Standard MCA classification uses "${typeInfo.aliasFor}".`,
        severity: 'warning',
      });
    }

    // Strict listing status vs company type compatibility review
    if (listingChar === 'L' && typeInfo.listingForbidden) {
      typeState = 'error';
      diagnostics.push({
        segment: 'Listing vs type',
        message: `Strict review failed: ${typeInfo.fullName} (${typePart}) cannot be listed (L) on a stock exchange.`,
        severity: 'error',
      });
    } else if (listingChar === 'L' && !typeInfo.canBeListed) {
      if (typeState === 'ok') typeState = 'warning';
      const note =
        typePart === 'NPL'
          ? 'Strict review: Section 8 not for profit companies (NPL) do not list equity shares. Verify if registered for a Social Stock Exchange instrument or if L is a typo.'
          : `Strict review: ${typeInfo.fullName} (${typePart}) is normally unlisted (U), not listed (L). Verify against MCA master data.`;
      diagnostics.push({
        segment: 'Listing vs type',
        message: note,
        severity: 'warning',
      });
    }
  }

  segments.push({
    id: 'type',
    label: 'Company type',
    value: typePart,
    start: 12,
    end: 15,
    state: typeState,
    meaning: typeInfo ? typeInfo.label : 'Invalid code',
    detail: typeDetail,
  });

  // 6. Registration serial number (pos 16-21) — strict serial review
  let regState: 'ok' | 'warning' | 'error' = 'ok';
  let regMeaning = `Serial ${regPart}`;
  let regDetail = 'Unique 6 digit sequential number issued by the Registrar of Companies.';

  if (!/^\d{6}$/.test(regPart)) {
    regState = 'error';
    regMeaning = 'Invalid serial';
    diagnostics.push({
      segment: 'Registration number (pos 16 to 21)',
      message: `Registration number must be 6 digits, found "${regPart}".${
        repairedReg !== regPart ? ` Did you mean ${repairedReg}?` : ''
      }`,
      severity: 'error',
    });
  } else if (regPart === '000000') {
    regState = 'error';
    regMeaning = 'All zero serial';
    regDetail = 'RoC registration serial numbers start from 000001 and cannot be 000000.';
    diagnostics.push({
      segment: 'Registration number (pos 16 to 21)',
      message: 'Strict serial review failed: RoC registration number cannot be 000000.',
      severity: 'error',
    });
  }

  segments.push({
    id: 'serial',
    label: 'RoC serial',
    value: regPart,
    start: 15,
    end: 21,
    state: regState,
    meaning: regMeaning,
    detail: regDetail,
  });

  // Build clean digit-repair suggestion if the repaired candidate is valid
  if (hadDigitLookalike) {
    const candidate = `${listingChar}${repairedIndustry}${statePart}${repairedYear}${typePart}${repairedReg}`;
    if (/^[LU]\d{5}[A-Z]{2}\d{4}[A-Z]{3}\d{6}$/.test(candidate)) {
      suggestedFix = candidate;
      fixReason = 'Replaced letter O/I with digit 0/1 in numeric segment(s)';
    }
  }

  const hasError = diagnostics.some((d) => d.severity === 'error');
  const hasWarning = diagnostics.some((d) => d.severity === 'warning');
  const status = hasError ? 'invalid' : hasWarning ? 'warning' : 'valid';

  return {
    lineNumber: base.lineNumber,
    rawInput: base.rawInput,
    normalized: value,
    normalizations: base.normalizations,
    status,
    entityKind: 'company',
    entityLabel: 'Company',
    listingStatus,
    stateCode: stateInfo ? statePart : null,
    stateName,
    rocOffice,
    incorporationYear: parsedYear !== null && parsedYear >= MIN_INCORPORATION_YEAR && parsedYear <= currentYear ? parsedYear : null,
    companyTypeCode: typeInfo ? typePart : null,
    companyTypeLabel,
    industryCode: /^\d{5}$/.test(industryPart) ? industryPart : null,
    industryEdition,
    industryDescription,
    registrationNumber: /^\d{6}$/.test(regPart) ? regPart : null,
    segments,
    diagnostics,
    suggestedFix,
    fixReason,
    duplicateOfLine: null,
  };
}
