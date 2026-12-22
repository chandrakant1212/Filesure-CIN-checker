export type VerdictStatus = 'valid' | 'warning' | 'invalid';

export type EntityKind = 'company' | 'llp' | 'foreign_company' | 'unknown';

export type SegmentState = 'ok' | 'warning' | 'error';

export interface IdentifierSegment {
  id: string;
  label: string;
  value: string;
  start: number;
  end: number; // exclusive
  state: SegmentState;
  meaning: string;
  detail?: string;
}

export interface DiagnosticMessage {
  segment?: string;
  message: string;
  severity: 'error' | 'warning';
}

export interface ParsedResult {
  lineNumber: number;
  rawInput: string;
  normalized: string;
  normalizations: string[];
  status: VerdictStatus;
  entityKind: EntityKind;
  entityLabel: string;
  listingStatus: string;
  stateCode: string | null;
  stateName: string;
  rocOffice: string | null;
  incorporationYear: number | null;
  companyTypeCode: string | null;
  companyTypeLabel: string;
  industryCode: string | null;
  industryEdition: string | null;
  industryDescription: string;
  registrationNumber: string | null;
  segments: IdentifierSegment[];
  diagnostics: DiagnosticMessage[];
  suggestedFix: string | null;
  fixReason: string | null;
  duplicateOfLine: number | null;
}

export interface BatchSummary {
  totalLines: number;
  blankLinesSkipped: number;
  validCount: number;
  warningCount: number;
  invalidCount: number;
  companyCount: number;
  llpCount: number;
  fcrnCount: number;
  unknownCount: number;
  duplicateCount: number;
  truncatedFrom: number | null;
  parseTimeMs: number;
}

export interface BatchParseOutput {
  results: ParsedResult[];
  summary: BatchSummary;
}
