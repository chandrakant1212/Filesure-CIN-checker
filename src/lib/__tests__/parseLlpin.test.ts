import { describe, expect, it } from 'vitest';
import { parseIdentifier } from '../parseIdentifier';

describe('parseLlpin and parseFcrn via parseIdentifier', () => {
  it('accepts valid domestic LLPINs including letters I and O', () => {
    const samples = ['AAA-0001', 'AAA-1234', 'AAI-2736', 'AAO-4093', 'ACB-7596', 'ZZZ-9999'];
    for (const s of samples) {
      const res = parseIdentifier(s, 1, 2026);
      expect(res.status).toBe('valid');
      expect(res.entityKind).toBe('llp');
      expect(res.listingStatus).toBe('Not applicable');
      expect(res.stateName).toBe('Not encoded in LLPIN');
    }
  });

  it('rejects 0000 LLPIN serial under strict serial review', () => {
    const res = parseIdentifier('AAI-0000', 1, 2026);
    expect(res.status).toBe('invalid');
    expect(res.entityKind).toBe('llp');
    expect(res.suggestedFix).toBeNull();
    expect(res.diagnostics.some((d) => d.message.includes('0000'))).toBe(true);
  });

  it('suggests fixes for missing hyphen and typographic dashes', () => {
    const noHyphen = parseIdentifier('AAA1234', 1, 2026);
    expect(noHyphen.status).toBe('invalid');
    expect(noHyphen.suggestedFix).toBe('AAA-1234');

    const enDash = parseIdentifier('AAZ\u20134455', 1, 2026);
    expect(enDash.status).toBe('invalid');
    expect(enDash.suggestedFix).toBe('AAZ-4455');

    const spaceSep = parseIdentifier('AAB 9876', 1, 2026);
    expect(spaceSep.status).toBe('invalid');
    expect(spaceSep.suggestedFix).toBe('AAB-9876');
  });

  it('recognizes valid FCRNs and rejects F00000 under strict serial review', () => {
    const fcrn = parseIdentifier('F04662', 1, 2026);
    expect(fcrn.status).toBe('valid');
    expect(fcrn.entityKind).toBe('foreign_company');
    expect(fcrn.companyTypeCode).toBe('FCRN');

    const fcrnZero = parseIdentifier('F00000', 1, 2026);
    expect(fcrnZero.status).toBe('invalid');
    expect(fcrnZero.entityKind).toBe('foreign_company');

    const fcrnDash = parseIdentifier('F-04662', 1, 2026);
    expect(fcrnDash.status).toBe('invalid');
    expect(fcrnDash.diagnostics.some((d) => d.message.includes('F04662'))).toBe(true);
  });

  it('gives helpful hints when users paste PAN, GSTIN, or DIN', () => {
    const pan = parseIdentifier('ABCDE1234F', 1, 2026);
    expect(pan.status).toBe('invalid');
    expect(pan.diagnostics[0]?.message).toContain('PAN');

    const gstin = parseIdentifier('27AAPFU0939F1ZV', 1, 2026);
    expect(gstin.status).toBe('invalid');
    expect(gstin.diagnostics[0]?.message).toContain('GSTIN');

    const din = parseIdentifier('00001695', 1, 2026);
    expect(din.status).toBe('invalid');
    expect(din.diagnostics[0]?.message).toContain('DIN');
  });
});
