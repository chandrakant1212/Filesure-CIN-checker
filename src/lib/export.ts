import type { ParsedResult } from './types';

/** Neutralizes CSV formula injection for spreadsheet apps (Excel / Sheets). */
export function csvSafeCell(value: string | number | null | undefined): string {
  const str = value === null || value === undefined ? '' : String(value);
  const guarded = /^[=+\-@\t\r]/.test(str) ? `'${str}` : str;
  return `"${guarded.replace(/"/g, '""')}"`;
}

export function exportToCsv(results: ParsedResult[]): string {
  const headers = [
    'Line',
    'Input',
    'Normalized',
    'Status',
    'Entity',
    'Listing',
    'State Code',
    'State',
    'RoC Office',
    'Incorporation Year',
    'Company Type Code',
    'Company Type',
    'Industry (NIC)',
    'NIC Edition',
    'Industry Description',
    'Serial Number',
    'Duplicate Of Line',
    'Findings',
    'Suggested Fix',
  ];

  const rows = results.map((r) => [
    r.lineNumber,
    r.rawInput,
    r.normalized,
    r.status,
    r.entityLabel,
    r.listingStatus,
    r.stateCode ?? '',
    r.stateName,
    r.rocOffice ?? '',
    r.incorporationYear ?? '',
    r.companyTypeCode ?? '',
    r.companyTypeLabel,
    r.industryCode ?? '',
    r.industryEdition ?? '',
    r.industryDescription,
    r.registrationNumber ?? '',
    r.duplicateOfLine ?? '',
    r.diagnostics.map((d) => d.message).join(' | '),
    r.suggestedFix ?? '',
  ]);

  return [headers.map(csvSafeCell).join(','), ...rows.map((row) => row.map(csvSafeCell).join(','))].join('\n');
}

export function exportToJson(results: ParsedResult[]): string {
  return JSON.stringify(results, null, 2);
}

export function triggerFileDownload(content: string, filename: string, mimeType: string): void {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = filename;
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
  URL.revokeObjectURL(url);
}
