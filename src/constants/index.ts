import type { NavItem, PersonalInfo, SocialLink } from '../types';

// ============================================================
// Personal Information — Edit this to personalize the portfolio
// ============================================================

export const PERSONAL_INFO: PersonalInfo = {
  name: 'Satrio Wicaksono Nugroho',
  title: 'Fresh Graduate | Front-End developer',
  subtitle: 'I craft digital experiences that matter.',
  bio: 'Frontend / Full Stack Developer with hands-on experience in building scalable web and mobile applications using React TypeScript, Java Spring Boot, and React Native. Skilled in modern technologies such as React Query, Zustand, WebSocket, SSE, PostgreSQL, and Docker, with a focus on clean architecture and user experience. Experienced in developing real-time applications, REST API integration, and a published web-based expert system project. Strong team player with leadership experience from student organizations and a commitment to continuous learning and delivering impactful solutions.',
  email: 'satriown10@gmail.com',
  location: 'Indonesia',
  resumeUrl: '/resume.pdf',
};

// ============================================================
// Navigation Links
// ============================================================

export const NAV_ITEMS: NavItem[] = [
  { label: 'Home', href: '#hero' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact', href: '#contact' },
];

// ============================================================
// Social Links
// ============================================================

export const SOCIAL_LINKS: SocialLink[] = [
  { platform: 'GitHub', url: 'https://github.com/4LuckMi', icon: 'github' },
  { platform: 'LinkedIn', url: 'https://linkedin.com/in/satrio-wicaksono-nugroho-32bb6b211/', icon: 'linkedin' },
  { platform: 'Instagram', url: 'https://instagram.com/satriown_21', icon: 'instagram' },
  { platform: 'Email', url: 'mailto:satriown10@gmail.com', icon: 'mail' },
];

// ============================================================
// App-wide Constants
// ============================================================

export const SITE_TITLE = 'Your Name — Portfolio';
export const SITE_DESCRIPTION = 'Full Stack Developer Portfolio';

export const ANIMATION_DURATION = 0.6;
export const STAGGER_DELAY = 0.1;
