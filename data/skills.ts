export interface SkillCategory {
  title: string;
  items: string[];
}

export const skills: SkillCategory[] = [
  {
    title: 'Languages',
    items: ['TypeScript', 'JavaScript', 'Python', 'SQL'],
  },
  {
    title: 'Frontend',
    items: ['React', 'Next.js', 'Tailwind CSS', 'HTML & CSS'],
  },
  {
    title: 'Backend',
    items: ['Node.js', 'REST APIs', 'Telegram Bot API', 'Webhooks'],
  },
  {
    title: 'AI & Automation',
    items: ['OpenAI / LLM APIs', 'Prompt design', 'Workflow automation'],
  },
  {
    title: 'Data',
    items: ['PostgreSQL', 'Firebase', 'IndexedDB', 'localStorage'],
  },
  {
    title: 'Tooling',
    items: ['Git & GitHub', 'Docker', 'Vercel', 'VS Code'],
  },
];
