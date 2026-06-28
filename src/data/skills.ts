import type { Skill } from '../types';

// ============================================================
// Skills Data — Categorized tech skills
// ============================================================

export const SKILLS: Skill[] = [
  // Frontend
  { name: 'TypeScript', category: 'Frontend', level: 'advanced' },
  { name: 'HTML / CSS', category: 'Frontend', level: 'advanced' },
  { name: 'Tailwind CSS', category: 'Frontend', level: 'advanced' },
  { name: 'Next.js', category: 'Frontend', level: 'beginner' },
  { name: 'Laravel Blade', category: 'Frontend', level: 'beginner' },

  // Backend
  { name: 'Java Spring Boot', category: 'Backend', level: 'intermediate' },
  { name: 'PHP Native', category: 'Backend', level: 'intermediate' },
  { name: 'Laravel', category: 'Backend', level: 'beginner' },

  // Mobile
  { name: 'React Native', category: 'Mobile', level: 'intermediate' },
  { name: 'Flutter', category: 'Mobile', level: 'beginner' },
  { name: 'Kotlin', category: 'Mobile', level: 'beginner' },

  // Database
  { name: 'MySQL', category: 'Database', level: 'advanced' },
  { name: 'PostgreSQL', category: 'Database', level: 'intermediate' },

  // Tools
  { name: 'Figma', category: 'Design', level: 'advanced' },
  { name: 'Postman', category: 'Tools', level: 'intermediate' },
  { name: 'Katalon', category: 'Tools', level: 'intermediate' },
  { name: 'Git & GitHub', category: 'Tools', level: 'advanced' },
  { name: 'VS Code', category: 'Tools', level: 'advanced' }
];

export const SKILL_CATEGORIES = [
  'Frontend',
  'Backend',
  'Mobile',
  'Database',
  'Design',
  'Tools',
] as const;

