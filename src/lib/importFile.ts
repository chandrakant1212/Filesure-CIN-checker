export interface ImportedFileSummary {
  text: string;
  sourceName: string;
  mode: 'txt' | 'csv';
  detectedColumn: string | null;
  lineCount: number;
  skippedHeader: boolean;
}

const HEADER_MATCHERS = /\b(cin|llpin|fcrn|identifier|company\s*id|entity\s*id|registration\s*number)\b/i;
const ID_LIKE = /^([LU]\d{5}[A-Z]{2}\d{4}[A-Z]{3}\d{6}|[A-Z]{3}-\d{4}|F\d{5})$/i;

function parseCsvLine(line: string): string[] {
  const cells: string[] = [];
  let current = '';
  let inQuotes = false;

  for (let i = 0; i < line.length; i++) {
    const ch = line[i]!;
    if (ch === '"') {
      if (inQuotes && line[i + 1] === '"') {
        current += '"';
        i++;
      } else {
        inQuotes = !inQuotes;
      }
    } else if (ch === ',' && !inQuotes) {
      cells.push(current.trim());
      current = '';
    } else {
      current += ch;
    }
  }
  cells.push(current.trim());
  return cells;
}

/**
 * Extracts identifiers from uploaded .txt or .csv files strictly inside the browser.
 * For multi column CSV files, auto detects the column by header name or identifier pattern.
 */
export function parseUploadedFileContent(content: string, filename: string): ImportedFileSummary {
  const isCsv = filename.toLowerCase().endsWith('.csv');
  const clean = content.replace(/^\uFEFF/, '');
  const rawLines = clean.split(/\r\n|\n|\r/).filter((l) => l.trim() !== '');

  if (!isCsv || rawLines.length === 0) {
    return {
      text: rawLines.join('\n'),
      sourceName: filename,
      mode: 'txt',
      detectedColumn: null,
      lineCount: rawLines.length,
      skippedHeader: false,
    };
  }

  const parsedRows = rawLines.map(parseCsvLine);
  const firstRow = parsedRows[0] ?? [];
  const isSingleColumn = parsedRows.every((row) => row.length <= 1);

  if (isSingleColumn) {
    const firstCell = (firstRow[0] ?? '').trim();
    const skippedHeader = HEADER_MATCHERS.test(firstCell) && !ID_LIKE.test(firstCell);
    const data = skippedHeader ? parsedRows.slice(1) : parsedRows;
    const values = data.map((r) => r[0] ?? '').filter((v) => v !== '');
    return {
      text: values.join('\n'),
      sourceName: filename,
      mode: 'csv',
      detectedColumn: skippedHeader ? firstCell : 'Column 1',
      lineCount: values.length,
      skippedHeader,
    };
  }

  // Prefer column matching header name
  let targetCol = firstRow.findIndex((cell) => HEADER_MATCHERS.test(cell));
  let skippedHeader = targetCol !== -1;

  // Otherwise score columns by how many sample rows look like CIN / LLPIN / FCRN
  if (targetCol === -1) {
    const sampleRows = parsedRows.slice(0, 50);
    const colCount = Math.max(...sampleRows.map((r) => r.length));
    let bestScore = -1;
    for (let c = 0; c < colCount; c++) {
      let score = 0;
      for (const row of sampleRows) {
        const val = (row[c] ?? '').replace(/[\s"]/g, '');
        if (ID_LIKE.test(val)) score++;
      }
      if (score > bestScore) {
        bestScore = score;
        targetCol = c;
      }
    }
    if (targetCol < 0) targetCol = 0;
    const headerCandidate = firstRow[targetCol] ?? '';
    skippedHeader = !ID_LIKE.test(headerCandidate) && /^[A-Za-z\s_]+$/.test(headerCandidate);
  }

  const dataRows = skippedHeader ? parsedRows.slice(1) : parsedRows;
  const extracted = dataRows
    .map((row) => (row[targetCol] ?? '').trim())
    .filter((v) => v !== '');

  return {
    text: extracted.join('\n'),
    sourceName: filename,
    mode: 'csv',
    detectedColumn: firstRow[targetCol] || `Column ${targetCol + 1}`,
    lineCount: extracted.length,
    skippedHeader,
  };
}
