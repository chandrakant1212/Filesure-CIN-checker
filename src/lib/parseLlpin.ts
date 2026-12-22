import type { DiagnosticMessage, IdentifierSegment, ParsedResult } from './types';

/**
 * Domestic Indian LLPIN format: 3 uppercase letters (A-Z, including I and O),
 * a mandatory ASCII hyphen '-', and 4 digits (0001-9999). Total length: 8 characters.
 *
 * NOTE: A common AI misconception claims I and O are excluded from LLPINs.
 * Verified real MCA records include AAI-2736, AAI-6717, AAO-4093, and AAO-2433.
 */
export function parseLlpin(base: {
  lineNumber: number;
  rawInput: string;
  normalized: string;
  normalizations: string[];
}): ParsedResult {
  const value = base.normalized;
  const diagnostics: DiagnosticMessage[] = [];
  const segments: IdentifierSegment[] = [];
  let suggestedFix: string | null = null;
  let fixReason: string | null = null;

  const missingHyphenMatch = /^([A-Z]{3})(\d{4})$/.exec(value);
  const altSeparatorMatch = /^([A-Z]{3})[\u2010-\u2015\u2212_\s/]+(\d{4})$/.exec(value);
  const standardMatch = /^([A-Z]{3})-(\d{4})$/.exec(value);

  if (standardMatch) {
    const prefix = standardMatch[1]!;
    const serial = standardMatch[2]!;
    const serialInvalid = serial === '0000';

    if (serialInvalid) {
      diagnostics.push({
        segment: 'Serial (pos 5 to 8)',
        message: 'Strict serial review failed: LLPIN sequence numbers start at 0001 and cannot be 0000.',
        severity: 'error',
      });
    }

    segments.push(
      {
        id: 'prefix',
        label: 'Series prefix',
        value: prefix,
        start: 0,
        end: 3,
        state: 'ok',
        meaning: `Sequential block ${prefix}`,
        detail: 'All uppercase letters A through Z are valid (including I and O). Does not encode state or year.',
      },
      {
        id: 'hyphen',
        label: 'Separator',
        value: '-',
        start: 3,
        end: 4,
        state: 'ok',
        meaning: 'Mandatory hyphen',
      },
      {
        id: 'serial',
        label: 'Sequence',
        value: serial,
        start: 4,
        end: 8,
        state: serialInvalid ? 'error' : 'ok',
        meaning: serialInvalid ? 'Invalid serial 0000' : `Serial ${serial}`,
        detail: 'Sequential 4 digit identifier within the 3 letter series block (0001 to 9999).',
      }
    );

    return {
      lineNumber: base.lineNumber,
      rawInput: base.rawInput,
      normalized: value,
      normalizations: base.normalizations,
      status: serialInvalid ? 'invalid' : 'valid',
      entityKind: 'llp',
      entityLabel: 'LLP',
      listingStatus: 'Not applicable',
      stateCode: null,
      stateName: 'Not encoded in LLPIN',
      rocOffice: null,
      incorporationYear: null,
      companyTypeCode: 'LLP',
      companyTypeLabel: 'Limited Liability Partnership',
      industryCode: null,
      industryEdition: null,
      industryDescription: 'Not encoded in LLPIN',
      registrationNumber: serial,
      segments,
      diagnostics,
      suggestedFix: null,
      fixReason: null,
      duplicateOfLine: null,
    };
  }

  if (missingHyphenMatch) {
    const prefix = missingHyphenMatch[1]!;
    const serial = missingHyphenMatch[2]!;
    diagnostics.push({
      segment: 'Separator',
      message: `Missing hyphen separator. MCA LLPINs require 8 characters formatted as AAA-1234.`,
      severity: 'error',
    });
    if (serial === '0000') {
      diagnostics.push({
        segment: 'Serial',
        message: 'Strict serial review failed: LLPIN sequence numbers cannot be 0000.',
        severity: 'error',
      });
    } else {
      suggestedFix = `${prefix}-${serial}`;
      fixReason = 'Insert the mandatory hyphen separator';
    }
    segments.push(
      {
        id: 'prefix',
        label: 'Series prefix',
        value: prefix,
        start: 0,
        end: 3,
        state: 'ok',
        meaning: `Sequential block ${prefix}`,
      },
      {
        id: 'missing',
        label: 'Missing -',
        value: serial,
        start: 3,
        end: 7,
        state: 'error',
        meaning: 'Expected hyphen before 4 digits',
      }
    );
  } else if (altSeparatorMatch) {
    const prefix = altSeparatorMatch[1]!;
    const serial = altSeparatorMatch[2]!;
    diagnostics.push({
      segment: 'Separator',
      message: 'Use a standard ASCII hyphen (-) between the 3 letters and 4 digits instead of a space, underscore, or typographic dash.',
      severity: 'error',
    });
    if (serial === '0000') {
      diagnostics.push({
        segment: 'Serial',
        message: 'Strict serial review failed: LLPIN sequence numbers cannot be 0000.',
        severity: 'error',
      });
    } else {
      suggestedFix = `${prefix}-${serial}`;
      fixReason = 'Replace separator with a standard ASCII hyphen (-)';
    }
    segments.push({
      id: 'alt',
      label: 'Separator issue',
      value,
      start: 0,
      end: value.length,
      state: 'error',
      meaning: 'Non standard separator',
      detail: `Expected ${prefix}-${serial}`,
    });
  } else {
    diagnostics.push({
      message: `Invalid LLPIN format "${value}". Expected 3 uppercase letters, a hyphen (-), and 4 digits (for example AAA-1234).`,
      severity: 'error',
    });
    segments.push({
      id: 'raw',
      label: 'Invalid LLPIN',
      value,
      start: 0,
      end: value.length,
      state: 'error',
      meaning: 'Format mismatch',
      detail: 'Valid domestic LLPINs are 8 characters including the hyphen (0001 to 9999).',
    });
  }

  return {
    lineNumber: base.lineNumber,
    rawInput: base.rawInput,
    normalized: value,
    normalizations: base.normalizations,
    status: 'invalid',
    entityKind: 'llp',
    entityLabel: 'LLP (format error)',
    listingStatus: 'Not applicable',
    stateCode: null,
    stateName: 'Not encoded in LLPIN',
    rocOffice: null,
    incorporationYear: null,
    companyTypeCode: 'LLP',
    companyTypeLabel: 'Limited Liability Partnership',
    industryCode: null,
    industryEdition: null,
    industryDescription: 'Not encoded in LLPIN',
    registrationNumber: null,
    segments,
    diagnostics,
    suggestedFix,
    fixReason,
    duplicateOfLine: null,
  };
}
