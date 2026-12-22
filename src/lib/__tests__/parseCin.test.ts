import { describe, expect, it } from 'vitest';
import { STATE_CODES } from '../../data/stateCodes';
import { parseIdentifier } from '../parseIdentifier';

describe('parseCin via parseIdentifier', () => {
  it('decodes real verified Indian CINs accurately', () => {
    const reliance = parseIdentifier('L17110MH1973PLC019786', 1, 2026);
    expect(reliance.status).toBe('valid');
    expect(reliance.entityKind).toBe('company');
    expect(reliance.listingStatus).toBe('Listed');
    expect(reliance.stateCode).toBe('MH');
    expect(reliance.stateName).toBe('Maharashtra');
    expect(reliance.incorporationYear).toBe(1973);
    expect(reliance.companyTypeCode).toBe('PLC');
    expect(reliance.registrationNumber).toBe('019786');
    expect(reliance.industryEdition).toBe('NIC 2004');

    const filesure = parseIdentifier('U62013MH2023PTC411571', 2, 2026);
    expect(filesure.status).toBe('valid');
    expect(filesure.listingStatus).toBe('Unlisted');
    expect(filesure.incorporationYear).toBe(2023);
    expect(filesure.companyTypeCode).toBe('PTC');
    expect(filesure.industryEdition).toBe('NIC 2008');
    expect(filesure.industryDescription.toLowerCase()).toContain('computer');

    const tcs = parseIdentifier('L22210MH1995PLC084781', 3, 2026);
    expect(tcs.status).toBe('valid');
    expect(tcs.incorporationYear).toBe(1995);

    // Pre-1900 real company: The Bombay Dyeing and Manufacturing Company Limited
    const bombayDyeing = parseIdentifier('L17120MH1879PLC000037', 4, 2026);
    expect(bombayDyeing.status).toBe('valid');
    expect(bombayDyeing.incorporationYear).toBe(1879);
  });

  it('supports 2026 Maharashtra RoC split codes (MR, PN, ME) and warns if pre-2026', () => {
    const mr2026 = parseIdentifier('U41000MR2026PTC477199', 1, 2026);
    expect(mr2026.status).toBe('valid');
    expect(mr2026.stateName).toBe('Maharashtra');
    expect(mr2026.rocOffice).toContain('Mumbai II');

    const pn2026 = parseIdentifier('U25999PN2026PTC256295', 2, 2026);
    expect(pn2026.status).toBe('valid');
    expect(pn2026.stateName).toBe('Maharashtra');
    expect(pn2026.rocOffice).toContain('Pune');

    const me2026 = parseIdentifier('U62011ME2026PTC123456', 3, 2026);
    expect(me2026.status).toBe('valid');
    expect(me2026.stateName).toBe('Maharashtra');
    expect(me2026.rocOffice).toContain('Nagpur');

    const mrEarly = parseIdentifier('U41000MR2020PTC477199', 4, 2026);
    expect(mrEarly.status).toBe('warning');
    expect(mrEarly.diagnostics.some((d) => d.message.includes('2026'))).toBe(true);
  });

  it('accepts all documented state, UT, and RoC codes', () => {
    for (const [code, info] of Object.entries(STATE_CODES)) {
      const year = info.introducedYear ? Math.max(2026, info.introducedYear) : 2020;
      const cin = `U74999${code}${year}PTC123456`;
      const result = parseIdentifier(cin, 1, 2026);
      expect(result.stateCode).toBe(code);
      if (info.status === 'legacy') {
        expect(result.status).toBe('warning');
      } else {
        expect(result.status).toBe('valid');
      }
    }
  });

  it('recognizes all MCA company type codes and warns on legacy ULC', () => {
    const validTypes = ['PTC', 'PLC', 'OPC', 'GOI', 'SGC', 'NPL', 'FTC', 'FLC', 'GAP', 'GAT', 'ULL', 'ULT'];
    for (const t of validTypes) {
      const res = parseIdentifier(`U74999MH2020${t}123456`, 1, 2026);
      expect(res.status).toBe('valid');
      expect(res.companyTypeCode).toBe(t);
    }

    const ulc = parseIdentifier('U74999MH2020ULC123456', 1, 2026);
    expect(ulc.status).toBe('warning');
    expect(ulc.diagnostics.some((d) => d.message.includes('ULL'))).toBe(true);
  });

  it('enforces strict OPC, NPL, and serial review rules', () => {
    // OPC before 1 April 2014 -> invalid
    const opcPre2014 = parseIdentifier('U74999MH2010OPC123456', 1, 2026);
    expect(opcPre2014.status).toBe('invalid');
    expect(opcPre2014.diagnostics.some((d) => d.message.includes('2014'))).toBe(true);

    // OPC in 2014 -> valid
    const opc2014 = parseIdentifier('U74999MH2014OPC123456', 1, 2026);
    expect(opc2014.status).toBe('valid');

    // Listed OPC -> invalid
    const listedOpc = parseIdentifier('L74999DL2020OPC001234', 1, 2026);
    expect(listedOpc.status).toBe('invalid');
    expect(listedOpc.diagnostics.some((d) => d.message.toLowerCase().includes('cannot be listed'))).toBe(true);

    // Listed NPL -> strict warning
    const listedNpl = parseIdentifier('L85110MH2019NPL098765', 1, 2026);
    expect(listedNpl.status).toBe('warning');
    expect(listedNpl.diagnostics.some((d) => d.message.includes('Section 8'))).toBe(true);

    // Listed PTC -> strict warning
    const listedPtc = parseIdentifier('L17110MH1973PTC019786', 1, 2026);
    expect(listedPtc.status).toBe('warning');

    // All-zero RoC serial -> invalid
    const zeroSerial = parseIdentifier('U62013MH2023PTC000000', 1, 2026);
    expect(zeroSerial.status).toBe('invalid');
    expect(zeroSerial.diagnostics.some((d) => d.message.includes('000000'))).toBe(true);

    // All-zero NIC placeholder -> warning
    const zeroNic = parseIdentifier('U00000MH2022PTC012345', 1, 2026);
    expect(zeroNic.status).toBe('warning');
    expect(zeroNic.industryEdition).toBe('Placeholder');
  });

  it('catches multi-error CINs, fake NO state code, and wrong years', () => {
    const fakeNo = parseIdentifier('U72900NO2024PTC123456', 1, 2026);
    expect(fakeNo.status).toBe('invalid');
    expect(fakeNo.diagnostics.some((d) => d.message.includes('Noida'))).toBe(true);

    const multiError = parseIdentifier('X17110ZZ2099XYZ000000', 1, 2026);
    expect(multiError.status).toBe('invalid');
    expect(multiError.diagnostics.length).toBeGreaterThanOrEqual(4);

    const tooOld = parseIdentifier('L17110MH1849PLC000037', 1, 2026);
    expect(tooOld.status).toBe('invalid');
  });

  it('normalizes lowercase, spaces, quotes, trailing commas, and invisible chars', () => {
    const messy = parseIdentifier('  "\u200Bu62013mh2023ptc411571",  ', 1, 2026);
    expect(messy.status).toBe('valid');
    expect(messy.normalized).toBe('U62013MH2023PTC411571');
    expect(messy.normalizations.length).toBeGreaterThanOrEqual(3);
  });

  it('suggests fixes for missing leading zero, internal separators, and O/I swaps', () => {
    const missingZero = parseIdentifier('L17110MH1973PLC19786', 1, 2026);
    expect(missingZero.status).toBe('invalid');
    expect(missingZero.suggestedFix).toBe('L17110MH1973PLC019786');

    const withSpaces = parseIdentifier('L17110 MH1973 PLC019786', 1, 2026);
    expect(withSpaces.status).toBe('invalid');
    expect(withSpaces.suggestedFix).toBe('L17110MH1973PLC019786');

    const letterO = parseIdentifier('L1711OMH1973PLC019786', 1, 2026);
    expect(letterO.status).toBe('invalid');
    expect(letterO.suggestedFix).toBe('L17110MH1973PLC019786');
  });

  it('reflects NIC 2004 vs NIC 2008 division shift accurately', () => {
    const oldIt = parseIdentifier('U72200KA2005PTC036123', 1, 2026);
    expect(oldIt.industryEdition).toBe('NIC 2004');
    expect(oldIt.industryDescription.toLowerCase()).toContain('computer');

    const newRd = parseIdentifier('U72100KA2022PTC036123', 1, 2026);
    expect(newRd.industryEdition).toBe('NIC 2008');
    expect(newRd.industryDescription.toLowerCase()).toContain('research');

    const transition = parseIdentifier('U72200KA2011PTC036123', 1, 2026);
    expect(transition.industryEdition).toBe('NIC 2004 / 2008');
    expect(transition.industryDescription).toContain('NIC 2004');
    expect(transition.industryDescription).toContain('NIC 2008');
  });
});
