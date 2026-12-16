export interface Project {
  id: string;
  slug: string;
  title: string;
  tagline: string;
  /** what it actually does, in plain terms */
  summary: string;
  /** one concrete fact: users, volume, latency, or what broke and got fixed */
  note?: string;
  status: 'Live' | 'Building' | 'Paused';
  category: string;
  stack: string[];
  demoUrl?: string;
  repoUrl?: string;
  featured: boolean;
}

export const projects: Project[] = [
  {
    id: 'p1',
    slug: 'telegram-ai-gateway',
    title: 'Telegram ⇄ AI Gateway',
    tagline: 'One endpoint that routes Telegram messages to whichever model you point it at.',
    summary:
      'Handles webhook delivery from Telegram, picks the model from a per-chat config, streams the reply back into the same thread, and keeps the history so context survives a restart.',
    note: 'Rewrote the webhook handler after Telegram retries piled up duplicate replies under load.',
    status: 'Building',
    category: 'AI / Automation',
    stack: ['TypeScript', 'Node.js', 'Telegram Bot API', 'OpenAI', 'Next.js'],
    repoUrl: 'https://github.com/domoiki/telegram-ai-gateway',
    featured: true,
  },
  {
    id: 'p2',
    slug: 'synx-absensi',
    title: 'Synx Absensi',
    tagline: 'Check-in and check-out for a small team, without the enterprise suite.',
    summary:
      'Staff clock in from a phone; admins see the day at a glance and export a monthly sheet. Built because the alternative was a spreadsheet that nobody trusted.',
    note: 'Running daily with a real team. The monthly export replaces about an hour of manual reconciliation.',
    status: 'Live',
    category: 'Business Tools',
    stack: ['TypeScript', 'Next.js', 'Tailwind CSS', 'PostgreSQL'],
    demoUrl: 'https://synx-absensi.vercel.app',
    repoUrl: 'https://github.com/domoiki/synx-absensi',
    featured: true,
  },
  {
    id: 'p3',
    slug: 'synx-joyo',
    title: 'Synx Joyo',
    tagline: 'A workspace with tasks, notes and nothing else competing for attention.',
    summary:
      'Three panes, keyboard-first, state kept locally so it opens instantly. No onboarding flow, no notifications, no streak to maintain.',
    status: 'Live',
    category: 'Productivity',
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'Firebase'],
    demoUrl: 'https://synx-joyo.vercel.app',
    repoUrl: 'https://github.com/domoiki/synx-joyo',
    featured: false,
  },
  {
    id: 'p4',
    slug: 'savelink',
    title: 'SaveLink',
    tagline: 'Save a link, tag it, find it again. That is the whole product.',
    summary:
      'Stores links in the browser with tags and full-text search across titles and notes. No account, no sync, no server holding your reading list.',
    status: 'Building',
    category: 'Utility',
    stack: ['TypeScript', 'Next.js', 'Tailwind CSS', 'IndexedDB'],
    repoUrl: 'https://github.com/domoiki/savelink',
    featured: false,
  },
];
