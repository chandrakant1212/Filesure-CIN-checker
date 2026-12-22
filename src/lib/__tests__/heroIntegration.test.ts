import { describe, expect, it } from 'vitest';
import { HERO_ANNOTATIONS } from '../../components/MarbleBackdrop';
import { parseBatch } from '../parseBatch';
import { parseIdentifier } from '../parseIdentifier';

describe('hero decorative annotations and quick check flow', () => {
  it('uses only verified valid MCA identifiers for floating hero annotations', () => {
    const idAnnotations = HERO_ANNOTATIONS.filter((a) =>
      ['CIN', 'LLPIN', 'FCRN'].includes(a.label)
    );
    expect(idAnnotations.length).toBe(3);

    for (const item of idAnnotations) {
      const parsed = parseIdentifier(item.value, 1, 2026);
      expect(parsed.status).toBe('valid');
    }
  });

  it('handles single-line quick check fixes and multi-line bulk handoff cleanly', () => {
    const fixable = parseIdentifier('AAA1234', 1, 2026);
    expect(fixable.status).toBe('invalid');
    expect(fixable.suggestedFix).toBe('AAA-1234');

    const bulkHandoff = parseBatch('L17110MH1973PLC019786\nAAI-2736\nF04662', 2026);
    expect(bulkHandoff.summary.validCount).toBe(3);
    expect(bulkHandoff.summary.companyCount).toBe(1);
    expect(bulkHandoff.summary.llpCount).toBe(1);
    expect(bulkHandoff.summary.fcrnCount).toBe(1);
  });
});
