export interface SampleBatch {
  id: string;
  label: string;
  description: string;
  content: string;
}

export const SAMPLE_BATCHES: SampleBatch[] = [
  {
    id: 'mixed',
    label: 'Mixed real batch',
    description: 'Verified companies, 2026 RoC codes, LLPINs, and a foreign FCRN',
    content: [
      'L17110MH1973PLC019786',
      'U62013MH2023PTC411571',
      'L22210MH1995PLC084781',
      'L17120MH1879PLC000037',
      'U41000MR2026PTC477199',
      'U25999PN2026PTC256295',
      'AAA-1234',
      'AAI-2736',
      'AAO-4093',
      'ACB-7596',
      'F04662',
    ].join('\n'),
  },
  {
    id: 'tricky',
    label: 'Tricky edge cases',
    description: 'Tests strict serial review, pre 2014 OPC, L + NPL, typos, and fake state codes',
    content: [
      'U74999MH2010OPC123456',
      'L74999DL2020OPC001234',
      'L85110MH2019NPL098765',
      'U62013MH2023PTC000000',
      'L17110MH1973PTC019786',
      'U72900NO2024PTC123456',
      'U01403OR2012PTC014521',
      'U72200TG2014PTC095123',
      'U74999UR2016PTC006543',
      'U00000MH2022ULC012345',
      'AAA1234',
      'AAI-0000',
      'u62013mh2023ptc411571',
      'L1711O0MH1973PLC019786',
      'L17110MH1973PLC019786',
      'F00000',
      'ABCDE1234F',
    ].join('\n'),
  },
  {
    id: 'fcrn-llp',
    label: 'LLPs and FCRNs',
    description: 'Valid LLPINs including I and O letters plus foreign company numbers',
    content: [
      'AAA-0001',
      'AAI-2736',
      'AAO-4093',
      'ACB-7596',
      'AAZ–4455',
      'AB 1234',
      'F04662',
      'F06120',
      'F03214',
      'F00000',
    ].join('\n'),
  },
];
