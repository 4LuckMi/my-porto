import type { Project } from '../types';

// ============================================================
// Projects Data — sourced from github.com/4LuckMi
// ============================================================

export const PROJECTS: Project[] = [
  {
    id: 'proj-skripsi',
    title: 'Skripsi — Sistem Informasi',
    description:
      'Proyek tugas akhir (skripsi) berbasis web dengan fitur manajemen data dan sistem informasi terintegrasi.',
    longDescription:
      'Aplikasi web yang dibangun sebagai proyek tugas akhir. Menggunakan tumpukan teknologi modern untuk membangun sistem informasi yang lengkap dengan manajemen data, autentikasi pengguna, dan dashboard.',
    tags: ['PHP', 'Laravel', 'MySQL', 'Bootstrap', 'Web'],
    githubUrl: 'https://github.com/4LuckMi/skripsi',
    featured: true,
    category: 'Web',
    year: 2025,
  },
  {
    id: 'proj-boot-pathfinder',
    title: 'Boot Pathfinder Student',
    description:
      'Aplikasi Spring Boot terintegrasi dengan Gemini AI untuk membantu mahasiswa menemukan jalur belajar yang tepat.',
    longDescription:
      'Aplikasi backend sederhana yang dibangun menggunakan framework Spring Boot dan terintegrasi dengan Google Gemini AI. Memberikan rekomendasi jalur belajar bagi mahasiswa berdasarkan minat dan kemampuan.',
    tags: ['Java', 'Spring Boot', 'Gemini AI', 'REST API', 'Backend'],
    githubUrl: 'https://github.com/4LuckMi/boot-pathfinder-student',
    featured: true,
    category: 'Backend',
    year: 2025,
  },
  {
    id: 'proj-backend-recom-film',
    title: 'Film Recommendation Engine',
    description:
      'Aplikasi backend untuk merekomendasikan film berdasarkan hobi dan preferensi pengguna.',
    longDescription:
      'Sistem rekomendasi film berbasis backend yang menganalisis hobi pengguna untuk memberikan saran film yang relevan. Dibangun dengan arsitektur RESTful API yang ringan dan efisien.',
    tags: ['Backend', 'REST API', 'Recommendation System', 'Java'],
    githubUrl: 'https://github.com/4LuckMi/backend-recom-film',
    featured: true,
    category: 'Backend',
    year: 2025,
  },
  {
    id: 'proj-final-project',
    title: 'Final Project — TypeScript',
    description:
      'Proyek akhir fullstack menggunakan TypeScript dengan arsitektur modern dan fitur lengkap.',
    longDescription:
      'Final project yang menggunakan TypeScript sebagai bahasa utama. Mencakup implementasi fitur-fitur fullstack dengan pengelolaan state yang baik dan komponen yang reusable.',
    tags: ['TypeScript', 'React', 'Node.js', 'Fullstack'],
    githubUrl: 'https://github.com/4LuckMi/final-project',
    featured: false,
    category: 'Web',
    year: 2026,
  },
  {
    id: 'proj-data-fetching-flutter',
    title: 'Data Fetching Flutter App',
    description:
      'Aplikasi mobile Flutter yang mengimplementasikan berbagai teknik fetching data dari REST API.',
    longDescription:
      'Aplikasi Flutter yang mendemonstrasikan cara mengambil dan menampilkan data dari API eksternal. Menggunakan Dart dan Flutter untuk membangun UI yang responsif dengan manajemen state yang efektif.',
    tags: ['Flutter', 'Dart', 'REST API', 'Mobile', 'HTTP'],
    githubUrl: 'https://github.com/4LuckMi/data_fetching_flutter',
    featured: false,
    category: 'Mobile',
    year: 2026,
  },
  {
    id: 'proj-first-flutter',
    title: 'First Flutter Build',
    description:
      'Proyek Flutter pertama — eksplorasi dasar-dasar pengembangan aplikasi mobile cross-platform.',
    longDescription:
      'Proyek awal untuk mempelajari Flutter dan Dart. Mengimplementasikan widget dasar, navigasi, dan interaksi pengguna dalam aplikasi mobile sederhana.',
    tags: ['Flutter', 'Dart', 'Mobile', 'Cross-platform'],
    githubUrl: 'https://github.com/4LuckMi/first-build-flutter',
    featured: false,
    category: 'Mobile',
    year: 2026,
  },
  {
    id: 'proj-simple-parking',
    title: 'Simple Parking App',
    description:
      'Aplikasi manajemen parkir sederhana dibangun dengan C# untuk mengelola slot dan transaksi parkir.',
    longDescription:
      'Sistem manajemen parkir berbasis desktop yang dibangun menggunakan C#. Fitur mencakup pencatatan kendaraan masuk/keluar, kalkulasi tarif, dan laporan sederhana.',
    tags: ['C#', '.NET', 'Desktop', 'Management System'],
    githubUrl: 'https://github.com/4LuckMi/simple-app-parking',
    featured: false,
    category: 'Other',
    year: 2025,
  },
  {
    id: 'proj-react-basic',
    title: 'React Basic Library',
    description:
      'Eksplorasi library React — komponen dasar, hooks, state management, dan pola arsitektur modern.',
    longDescription:
      'Proyek pembelajaran React yang mencakup penggunaan komponen fungsional, React Hooks, pengelolaan state lokal, dan integrasi TypeScript. Fondasi penting sebelum membangun aplikasi skala besar.',
    tags: ['React', 'TypeScript', 'Hooks', 'Frontend'],
    githubUrl: 'https://github.com/4LuckMi/react-basic',
    featured: false,
    category: 'Web',
    year: 2025,
  },
  {
    id: 'proj-build-sveltekit',
    title: 'SvelteKit First Build',
    description:
      'Eksplorasi SvelteKit — framework modern berbasis Svelte untuk membangun web app yang cepat dan ringan.',
    longDescription:
      'Proyek perdana menggunakan SvelteKit sebagai framework web. Menjelajahi fitur-fitur unggulan Svelte seperti reactivity system, stores, dan SSR (Server Side Rendering) yang efisien.',
    tags: ['Svelte', 'SvelteKit', 'TypeScript', 'SSR', 'Web'],
    githubUrl: 'https://github.com/4LuckMi/build-sveltekit',
    featured: false,
    category: 'Web',
    year: 2026,
  },
  {
    id: 'proj-first-nextjs',
    title: 'First Next.js Init',
    description:
      'Inisialisasi proyek Next.js pertama — eksplorasi routing, SSR, API Routes, dan fitur-fitur Next.js.',
    longDescription:
      'Proyek awal Next.js yang mengeksplorasi file-based routing, Server Side Rendering, Static Site Generation, dan pembuatan API Routes. Titik awal untuk memahami ekosistem Next.js secara menyeluruh.',
    tags: ['Next.js', 'TypeScript', 'React', 'SSR', 'Web'],
    githubUrl: 'https://github.com/4LuckMi/first-init-nextjs',
    featured: false,
    category: 'Web',
    year: 2026,
  },
];

export const FEATURED_PROJECTS = PROJECTS.filter((p) => p.featured);
export const PROJECT_CATEGORIES = ['All', 'Web', 'Mobile', 'Backend', 'Other'] as const;

