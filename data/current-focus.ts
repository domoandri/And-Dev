export interface FocusItem {
  title: string;
  description: string;
  stage: 'Active' | 'Exploring' | 'Paused';
  updatedAt: string;
}

export const currentFocus: FocusItem[] = [
  {
    title: 'Telegram gateway reliability',
    description:
      'Deduplicating webhook retries and making model failover decide faster when the primary endpoint times out.',
    stage: 'Active',
    updatedAt: '2026-12-01',
  },
  {
    title: 'This portfolio',
    description:
      'Cutting it back to one accent, sharp edges and real project notes. Fewer sections, each one earning its place.',
    stage: 'Active',
    updatedAt: '2026-12-07',
  },
  {
    title: 'Local-first utilities',
    description:
      'Reading about IndexedDB and CRDTs, with the idea of making SaveLink work offline by default rather than as an afterthought.',
    stage: 'Exploring',
    updatedAt: '2026-11-18',
  },
];
