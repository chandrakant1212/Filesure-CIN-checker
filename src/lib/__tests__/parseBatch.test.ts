import { describe, expect, it } from 'vitest';
import { MAX_BATCH_LINES, parseBatch } from '../parseBatch';

describe('parseBatch', () => {
  it('handles blank lines, CRLF endings, duplicates, and mixed entity counts', () => {
    const input = [
      'L17110MH1973PLC019786',
      '',
      '   ',
      'AAA-1234',
      'F04662',
      'l17110mh1973plc019786',
      'BAD-INPUT',
    ].join('\r\n');

    const { results, summary } = parseBatch(input, 2026);
    expect(results).toHaveLength(5);
    expect(summary.blankLinesSkipped).toBe(2);
    expect(summary.companyCount).toBe(2);
    expect(summary.llpCount).toBe(1);
    expect(summary.fcrnCount).toBe(1);
    expect(summary.unknownCount).toBe(1);
    expect(summary.duplicateCount).toBe(1);
    expect(results[3]?.duplicateOfLine).toBe(1);
    expect(results[3]?.status).toBe('warning');
  });

  it('parses 10,000 lines quickly without error', () => {
    const rows = Array.from({ length: 10000 }, (_, i) =>
      i % 3 === 0
        ? `U62013MH2023PTC${String(100001 + i).padStart(6, '0')}`
        : i % 3 === 1
          ? `AAA-${String((i % 9998) + 1).padStart(4, '0')}`
          : `F${String((i % 99998) + 1).padStart(5, '0')}`
    ).join('\n');

    const { results, summary } = parseBatch(rows, 2026);
    expect(results).toHaveLength(10000);
    expect(summary.invalidCount).toBe(0);
    expect(summary.parseTimeMs).toBeLessThan(1000);
  });

  it('caps extremely large inputs gracefully above MAX_BATCH_LINES', () => {
    const rows = new Array(MAX_BATCH_LINES + 5).fill('AAA-1234').join('\n');
    const { results, summary } = parseBatch(rows, 2026);
    expect(results).toHaveLength(MAX_BATCH_LINES);
    expect(summary.truncatedFrom).toBe(MAX_BATCH_LINES + 5);
  });
});
