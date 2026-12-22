import { parseIdentifier } from './parseIdentifier';
import type { BatchParseOutput, BatchSummary, ParsedResult } from './types';

export const MAX_BATCH_LINES = 50000;

export function parseBatch(
  text: string,
  currentYear: number = new Date().getFullYear()
): BatchParseOutput {
  const startedAt = typeof performance !== 'undefined' ? performance.now() : Date.now();
  const rawLines = text.split(/\r\n|\n|\r/);
  const truncatedFrom = rawLines.length > MAX_BATCH_LINES ? rawLines.length : null;
  const linesToProcess = truncatedFrom ? rawLines.slice(0, MAX_BATCH_LINES) : rawLines;

  const results: ParsedResult[] = [];
  const seenNormalized = new Map<string, number>();

  let blankLinesSkipped = 0;
  let validCount = 0;
  let warningCount = 0;
  let invalidCount = 0;
  let companyCount = 0;
  let llpCount = 0;
  let fcrnCount = 0;
  let unknownCount = 0;
  let duplicateCount = 0;

  for (let i = 0; i < linesToProcess.length; i++) {
    const rawLine = linesToProcess[i] ?? '';
    if (rawLine.replace(/[\u200B-\u200D\uFEFF\u2060\u00A0\s]/g, '') === '') {
      blankLinesSkipped++;
      continue;
    }

    const parsed = parseIdentifier(rawLine, i + 1, currentYear);

    const firstLine = seenNormalized.get(parsed.normalized);
    if (firstLine !== undefined) {
      parsed.duplicateOfLine = firstLine;
      duplicateCount++;
      parsed.diagnostics.push({
        segment: 'Duplicate',
        message: `Duplicate of line ${firstLine}.`,
        severity: 'warning',
      });
      if (parsed.status === 'valid') {
        parsed.status = 'warning';
      }
    } else {
      seenNormalized.set(parsed.normalized, parsed.lineNumber);
    }

    if (parsed.status === 'valid') validCount++;
    else if (parsed.status === 'warning') warningCount++;
    else invalidCount++;

    if (parsed.entityKind === 'company') companyCount++;
    else if (parsed.entityKind === 'llp') llpCount++;
    else if (parsed.entityKind === 'foreign_company') fcrnCount++;
    else unknownCount++;

    results.push(parsed);
  }

  const endedAt = typeof performance !== 'undefined' ? performance.now() : Date.now();

  const summary: BatchSummary = {
    totalLines: results.length,
    blankLinesSkipped,
    validCount,
    warningCount,
    invalidCount,
    companyCount,
    llpCount,
    fcrnCount,
    unknownCount,
    duplicateCount,
    truncatedFrom,
    parseTimeMs: Math.round((endedAt - startedAt) * 10) / 10,
  };

  return { results, summary };
}
