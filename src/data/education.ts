/**
 * Education: main degrees plus academic roots.
 */

export interface DegreeEntry {
  degree: string;
  institution: string;
  university?: string;
  period: string;
  grade: string;
  mainProject?: string;
  miniProject?: string;
  description: string;
}

export interface AcademicRootEntry {
  name: string;
  level: string;
  description: string;
}

export const degrees: DegreeEntry[] = [
  {
    degree: 'MCA - Master of Computer Applications',
    institution: 'CCSIT Thalikullam',
    university: 'University of Calicut',
    period: '2023-2025',
    grade: 'First Class with Distinction | CGPA 8.39',
    mainProject: 'Stress Detection for IT Professionals',
    miniProject: 'Enhanced Personal Finance Tracker',
    description: 'The phase where academic learning turned into practical AI and software delivery.',
  },
  {
    degree: 'BCA - Bachelor of Computer Applications',
    institution: 'SNGCAS Nattika',
    university: 'University of Calicut',
    period: '2019-2023',
    grade: 'First Class | 140 Credits',
    description: 'The foundation for full-stack development, Python, and product thinking.',
  },
];

export const academicRoots: AcademicRootEntry[] = [
  {
    name: 'GFHSS, Nattika',
    level: 'Higher Secondary',
    description: 'A key phase for choosing technology as a serious career path.',
  },
  {
    name: 'KNMVHSS, Thirthalloor',
    level: 'High School',
    description: 'The first real interest in computers, logic, and technical curiosity.',
  },
  {
    name: 'South Mappila UP School, Ganeshamangalam',
    level: 'Upper Primary',
    description: 'Built confidence, discipline, and consistency with support from teachers.',
  },
  {
    name: 'East LP School, Ganeshamangalam',
    level: 'Primary School',
    description: 'The starting point for curiosity and steady growth.',
  },
];
