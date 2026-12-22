import { describe, expect, it } from 'vitest';
import { csvSafeCell, exportToCsv } from '../export';
import { parseUploadedFileContent } from '../importFile';
import { parseIdentifier } from '../parseIdentifier';

describe('export and file import helpers', () => {
  it('guards CSV cells against formula injection', () => {
    expect(csvSafeCell('=CMD|"/C calc"!A0')).toBe('"\'=CMD|""/C calc""!A0"');
    expect(csvSafeCell('+1234')).toBe('"\'+1234"');
    expect(csvSafeCell('@SUM(A1)')).toBe('"\'@SUM(A1)"');
    expect(csvSafeCell('Normal')).toBe('"Normal"');
  });

  it('exports parsed rows cleanly to CSV', () => {
    const csv = exportToCsv([parseIdentifier('L17110MH1973PLC019786', 1, 2026)]);
    expect(csv).toContain('"L17110MH1973PLC019786"');
    expect(csv).toContain('"Maharashtra"');
  });

  it('extracts identifiers from multi-column CSV files by header or pattern', () => {
    const withHeader = [
      'Company Name,CIN,Notes',
      '"Reliance Industries, Ltd",L17110MH1973PLC019786,Flagship',
      'FileSure India,U62013MH2023PTC411571,SaaS',
    ].join('\n');

    const res = parseUploadedFileContent(withHeader, 'clients.csv');
    expect(res.mode).toBe('csv');
    expect(res.detectedColumn).toBe('CIN');
    expect(res.skippedHeader).toBe(true);
    expect(res.text).toBe('L17110MH1973PLC019786\nU62013MH2023PTC411571');

    const noHeader = [
      'Alpha LLP,AAA-1234',
      'Beta Pvt Ltd,U62013MH2023PTC411571',
    ].join('\n');
    const res2 = parseUploadedFileContent(noHeader, 'list.csv');
    expect(res2.skippedHeader).toBe(false);
    expect(res2.lineCount).toBe(2);
    expect(res2.text).toContain('AAA-1234');
  });

  it('reads plain .txt files line by line', () => {
    const res = parseUploadedFileContent('AAA-1234\r\nF04662\r\n', 'batch.txt');
    expect(res.mode).toBe('txt');
    expect(res.lineCount).toBe(2);
    expect(res.text).toBe('AAA-1234\nF04662');
  });
});
