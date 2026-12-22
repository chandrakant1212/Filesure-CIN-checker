import type { DiagnosticMessage, IdentifierSegment, ParsedResult } from './types';

/**
 * Foreign Company Registration Number (FCRN) issued by MCA upon Form FC-1
 * approval for foreign companies establishing a place of business in India.
 * Standard format: 'F' followed by 5 digits (6 characters total, e.g. F04662).
 */
export function parseFcrn(base: {
  lineNumber: number;
  rawInput: string;
  normalized: string;
  normalizations: string[];
}): ParsedResult {
  const value = base.normalized;
  const serial = value.slice(1);
  const diagnostics: DiagnosticMessage[] = [];
  const isAllZero = serial === '00000';

  if (isAllZero) {
    diagnostics.push({
      segment: 'Serial (pos 2 to 6)',
      message: 'Strict serial review failed: FCRN registration serial cannot be 00000.',
      severity: 'error',
    });
  }

  const segments: IdentifierSegment[] = [
    {
      id: 'prefix',
      label: 'Entity flag',
      value: 'F',
      start: 0,
      end: 1,
      state: 'ok',
      meaning: 'Foreign Company',
      detail: 'Issued to foreign corporations registered under Section 380 of the Companies Act 2013 (Form FC-1).',
    },
    {
      id: 'serial',
      label: 'Serial',
      value: serial,
      start: 1,
      end: value.length,
      state: isAllZero ? 'error' : 'ok',
      meaning: isAllZero ? 'Invalid serial 00000' : `Serial ${serial}`,
      detail: '5 digit sequential identifier assigned by RoC Delhi / Central Registration Centre.',
    },
  ];

  return {
    lineNumber: base.lineNumber,
    rawInput: base.rawInput,
    normalized: value,
    normalizations: base.normalizations,
    status: isAllZero ? 'invalid' : 'valid',
    entityKind: 'foreign_company',
    entityLabel: 'Foreign Company (FCRN)',
    listingStatus: 'Foreign entity',
    stateCode: null,
    stateName: 'Central registry (RoC Delhi)',
    rocOffice: 'RoC Delhi (Form FC-1)',
    incorporationYear: null,
    companyTypeCode: 'FCRN',
    companyTypeLabel: 'Foreign Company Place of Business',
    industryCode: null,
    industryEdition: null,
    industryDescription: 'Not encoded in FCRN',
    registrationNumber: serial,
    segments,
    diagnostics,
    suggestedFix: null,
    fixReason: null,
    duplicateOfLine: null,
  };
}
