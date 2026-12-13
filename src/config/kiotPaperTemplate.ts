import type { PaperQuestionsState } from '../types/dashboard';

export interface QuestionSlotDefinition {
  index: number;
  section: 'SECTION-A' | 'SECTION-B' | 'SECTION-C';
  displayCode: string;
  marksHint: string;
}

export const KIOT_SAVED_TEMPLATE_SLOTS: QuestionSlotDefinition[] = [
  { index: 0, section: 'SECTION-A', displayCode: '1 (a)', marksHint: '2 Marks' },
  { index: 1, section: 'SECTION-A', displayCode: '1 (b)', marksHint: '2 Marks' },
  { index: 2, section: 'SECTION-A', displayCode: '1 (c)', marksHint: '2 Marks' },
  { index: 3, section: 'SECTION-A', displayCode: '1 (d)', marksHint: '2 Marks' },
  { index: 4, section: 'SECTION-A', displayCode: '1 (e)', marksHint: '2 Marks' },
  { index: 5, section: 'SECTION-A', displayCode: '1 (f)', marksHint: '2 Marks' },
  { index: 6, section: 'SECTION-A', displayCode: '1 (g)', marksHint: '2 Marks' },
  { index: 7, section: 'SECTION-B', displayCode: '2 (a)', marksHint: '7 Marks' },
  { index: 8, section: 'SECTION-B', displayCode: '2 (b)', marksHint: '7 Marks' },
  { index: 9, section: 'SECTION-B', displayCode: '2 (c)', marksHint: '7 Marks' },
  { index: 10, section: 'SECTION-B', displayCode: '2 (d)', marksHint: '7 Marks' },
  { index: 11, section: 'SECTION-B', displayCode: '2 (e)', marksHint: '7 Marks' },
  { index: 12, section: 'SECTION-C', displayCode: '3 (a)', marksHint: '7 Marks' },
  { index: 13, section: 'SECTION-C', displayCode: '3 (b)', marksHint: '7 Marks' },
  { index: 14, section: 'SECTION-C', displayCode: '4 (a)', marksHint: '7 Marks' },
  { index: 15, section: 'SECTION-C', displayCode: '4 (b)', marksHint: '7 Marks' },
  { index: 16, section: 'SECTION-C', displayCode: '5 (a)', marksHint: '7 Marks' },
  { index: 17, section: 'SECTION-C', displayCode: '5 (b)', marksHint: '7 Marks' },
  { index: 18, section: 'SECTION-C', displayCode: '6 (a)', marksHint: '7 Marks' },
  { index: 19, section: 'SECTION-C', displayCode: '6 (b)', marksHint: '7 Marks' },
  { index: 20, section: 'SECTION-C', displayCode: '7 (a)', marksHint: '7 Marks' },
  { index: 21, section: 'SECTION-C', displayCode: '7 (b)', marksHint: '7 Marks' },
];

export function mapSequenceToKiotTemplate(
  sequence: string[]
): PaperQuestionsState {
  const padded = Array.from({ length: 22 }, (_, i) => sequence[i] || '');

  return {
    sectionA: padded.slice(0, 7),
    sectionB: padded.slice(7, 12),
    sectionC: [
      { questionNumber: 3, a: padded[12], b: padded[13] },
      { questionNumber: 4, a: padded[14], b: padded[15] },
      { questionNumber: 5, a: padded[16], b: padded[17] },
      { questionNumber: 6, a: padded[18], b: padded[19] },
      { questionNumber: 7, a: padded[20], b: padded[21] },
    ],
  };
}
