import type { Experience } from '../types';

// ============================================================
// Experience Data — Work & Education Timeline
// ============================================================

export const EXPERIENCES: Experience[] = [
  {
    id: 'exp-enigma',
    company: 'Enigma Camp',
    role: 'Frontend Developer Intern',
    startDate: 'Nov 2025',
    endDate: 'May 2026',
    current: false,
    description:
      'Worked as a Frontend Developer Intern, focusing on developing responsive and user-friendly web applications using React TypeScript.',
    responsibilities: [
      'Built scalable applications using a feature-based component architecture, improving code organization and maintainability',
      'Developed reusable UI components and implemented clean and modular frontend structures',
      'Integrated RESTful APIs using React Query for efficient data fetching, caching, and state synchronization',
      'Managed global state using Zustand to ensure lightweight and scalable state management',
      'Implemented real-time features using Server-Sent Events (SSE) and WebSocket to handle live data updates',
      'Enhanced UX with Toast notifications for feedback handling and Lucide for consistent icon design',
      'Collaborated with team members in an Agile environment using Git for version control',
    ],
    tech: ['React', 'TypeScript', 'React Query', 'Zustand', 'SSE', 'WebSocket', 'Git', 'Tailwind CSS'],
    type: 'work',
  },
  {
    id: 'exp-smart',
    company: 'PT SMART Tbk',
    role: 'IT Support Specialist',
    startDate: 'Nov 2021',
    endDate: 'Apr 2022',
    description:
      'Magang selama 6 bulan sebagai IT Support — mendapatkan pengalaman berharga di bidang IT maupun soft skill komunikasi dan problem solving.',
    responsibilities: [
      'Menangani dan menyelesaikan masalah teknis pada komputer/laptop milik user',
      'Melakukan pemasangan dan pengecekan komponen hardware komputer dan laptop',
      'Mengelola penomoran dan inventarisasi aset komputer perusahaan',
      'Meningkatkan kemampuan komunikasi dan interpersonal dalam lingkungan profesional',
    ],
    tech: ['Hardware Troubleshooting', 'IT Support', 'Networking', 'Windows OS'],
    type: 'work',
  },
  {
    id: 'exp-unmer',
    company: 'Universitas Merdeka Madiun',
    role: 'Diploma in Informatics Management (D3)',
    startDate: 'Sep 2022',
    endDate: 'Oct 2025',
    description:
      'Menempuh pendidikan Diploma Manajemen Informatika dengan IPK 3.88. Aktif dalam organisasi kemahasiswaan dan penelitian ilmiah.',
    responsibilities: [
      'IPK: 3.88 / 4.00',
      'Aktif sebagai anggota Badan Eksekutif Mahasiswa (BEM) dan Himpunan Mahasiswa Manajemen Informatika (HMMI)',
      'Berkontribusi dalam penyelenggaraan event dan pengembangan kepemimpinan',
      'Merancang dan membangun sistem pakar berbasis web untuk pengambilan keputusan menggunakan rule-based logic',
      'Mempublikasikan karya ilmiah terkait sistem pakar berbasis web',
    ],
    tech: ['PHP', 'MySQL', 'JavaScript', 'HTML/CSS', 'Expert System', 'Web Development'],
    type: 'education',
  },
];

