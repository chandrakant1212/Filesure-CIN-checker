import { normalizeInput } from './normalize';
import { parseCin } from './parseCin';
import { parseFcrn } from './parseFcrn';
import { parseLlpin } from './parseLlpin';
import type { ParsedResult } from './types';

function detectOtherKnownId(value: string): string | null {
  if (/^[A-Z]{5}\d{4}[A-Z]$/.test(value)) {
    return 'This looks like a 10 character Indian PAN, not a CIN or LLPIN.';
  }
  if (/^\d{2}[A-Z]{5}\d{4}[A-Z]\d[Z][A-Z\d]$/.test(value)) {
    return 'This looks like a 15 character GSTIN, not a CIN or LLPIN.';
  }
  if (/^\d{8}$/.test(value)) {
    return 'This looks like an 8 digit Director Identification Number (DIN), not a CIN or LLPIN.';
  }
  if (/^F[\s\-_]*\d{4,6}$/.test(value) && !/^F\d{5}$/.test(value)) {
    return 'Foreign Company Registration Numbers (FCRN) use F followed by 5 digits with no separator (for example F04662).';
  }
  return null;
}

export function parseIdentifier(
  rawInput: string,
  lineNumber: number,
  currentYear: number = new Date().getFullYear()
): ParsedResult {
  const { normalized, changes } = normalizeInput(rawInput);
  const base = { lineNumber, rawInput, normalized, normalizations: changes };

  // Foreign Company Registration Number (FCRN): F + 5 digits
  if (/^F\d{5}$/.test(normalized)) {
    return parseFcrn(base);
  }

  // Domestic LLPIN (valid, missing hyphen, or alternate separator)
  if (
    /^[A-Z]{3}-\d{4}$/.test(normalized) ||
    /^[A-Z]{3}\d{4}$/.test(normalized) ||
    /^[A-Z]{3}[\u2010-\u2015\u2212_\s/]+\d{4}$/.test(normalized)
  ) {
    return parseLlpin(base);
  }

  // Strong CIN heuristic: length near 21 (17..25) or starts with L/U + digits + letters
  const compact = normalized.replace(/[\s\-_]/g, '');
  if (compact.length >= 16 && compact.length <= 26 && /^[A-Z\d]+$/.test(compact)) {
    return parseCin(base, currentYear);
  }
  if (/^[LU]\d{4,}/.test(compact)) {
    return parseCin(base, currentYear);
  }

  // Short LLPIN-like attempt (e.g., AB-1234, AAA-123, AAA-12345)
  if (/^[A-Z]{2,4}[\s\-_]\d{3,5}$/.test(normalized)) {
    return parseLlpin(base);
  }

  const otherHint = detectOtherKnownId(normalized);
  return {
    lineNumber,
    rawInput,
    normalized,
    normalizations: changes,
    status: 'invalid',
    entityKind: 'unknown',
    entityLabel: 'Unrecognized',
    listingStatus: 'Unknown',
    stateCode: null,
    stateName: 'Unknown',
    rocOffice: null,
    incorporationYear: null,
    companyTypeCode: null,
    companyTypeLabel: 'Unknown',
    industryCode: null,
    industryEdition: null,
    industryDescription: 'Unknown',
    registrationNumber: null,
    segments: [
      {
        id: 'unknown',
        label: 'Unrecognized',
        value: normalized,
        start: 0,
        end: normalized.length,
        state: 'error',
        meaning: `${normalized.length} characters`,
        detail: otherHint ?? 'Expected a 21 character CIN, an 8 character LLPIN (AAA-1234), or a 6 character FCRN (F04662).',
      },
    ],
    diagnostics: [
      {
        message:
          otherHint ??
          `Unrecognized identifier "${normalized}". Expected a 21 character CIN, an 8 character LLPIN (AAA-1234), or a 6 character FCRN (F04662).`,
        severity: 'error',
      },
    ],
    suggestedFix: null,
    fixReason: null,
    duplicateOfLine: null,
  };
}
