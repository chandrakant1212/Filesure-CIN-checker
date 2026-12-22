export interface NormalizedValue {
  normalized: string;
  changes: string[];
}

const INVISIBLE_CHARS = /[\u200B-\u200D\uFEFF\u2060]/g;

/**
 * Normalizes a pasted line while recording every transformation applied
 * so the UI can show users exactly what was cleaned up.
 */
export function normalizeInput(raw: string): NormalizedValue {
  const changes: string[] = [];
  let value = raw;

  if (INVISIBLE_CHARS.test(value)) {
    value = value.replace(INVISIBLE_CHARS, '');
    changes.push('Removed invisible zero width characters');
  }
  INVISIBLE_CHARS.lastIndex = 0;

  if (value.includes('\u00A0')) {
    value = value.replace(/\u00A0/g, ' ');
    changes.push('Converted non breaking space');
  }

  const trimmed = value.trim();
  if (trimmed !== value) {
    value = trimmed;
    changes.push('Trimmed surrounding whitespace');
  }

  // Strip trailing commas/semicolons first (common when copying one column from CSV)
  if (/[,;]+$/.test(value)) {
    value = value.replace(/[,;]+$/, '').trim();
    changes.push('Stripped trailing delimiter');
  }

  // Strip wrapping quotes after trailing delimiter removal
  if (
    (value.startsWith('"') && value.endsWith('"') && value.length > 2) ||
    (value.startsWith("'") && value.endsWith("'") && value.length > 2)
  ) {
    value = value.slice(1, -1).trim();
    changes.push('Stripped wrapping quotes');
  }

  const upper = value.toUpperCase();
  if (upper !== value) {
    value = upper;
    changes.push('Converted lowercase letters to uppercase');
  }

  return { normalized: value, changes };
}
