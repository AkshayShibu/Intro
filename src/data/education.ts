export interface EducationEntry {
  id: string;
  degree: string;
  institution: string;
  location?: string;
  period: string;
  score?: string;
  status: 'Current' | 'Completed';
  highlights: string[];
}

export const education: EducationEntry[] = [
  {
    id: 'mca',
    degree: 'Master of Computer Applications (MCA)',
    institution: 'Rajagiri College of Social Sciences',
    location: 'Kalamassery, Kochi',
    period: '2025 – 2027 (Expected)',
    score: 'CGPA: 8.4 (current)',
    status: 'Current',
    highlights: [
      'Focusing on backend engineering, parallel computing, machine learning, and software systems.',
      'Built the Kochi Parallel Route Planning System (OpenMP + Flask) and Parkinson’s Voice Detection pipeline during postgraduate studies.',
    ],
  },
  {
    id: 'bca',
    degree: 'Bachelor of Computer Applications (BCA)',
    institution: 'Ilahia College of Arts and Science',
    period: '2022 – 2025',
    score: 'CGPA: 7.45',
    status: 'Completed',
    highlights: [
      'Built foundational software engineering, database design, and web application development skills.',
      'Developed Inkwave (PHP/MySQL/AJAX e-library platform) and served as YIP Undergraduate Class Representative.',
    ],
  },
  {
    id: 'class-12',
    degree: 'Higher Secondary Education (Class XII)',
    institution: "St. Peter's HSS",
    location: 'Kolenchery',
    period: 'Completed',
    score: '93%',
    status: 'Completed',
    highlights: ['Graduated with 93% aggregate.'],
  },
  {
    id: 'class-10',
    degree: 'Secondary Education (Class X – CBSE)',
    institution: 'Mahatma Gandhi Public School',
    location: 'Chottanikkara',
    period: 'Completed',
    score: '90%',
    status: 'Completed',
    highlights: ['Completed CBSE Class X with 90% aggregate.'],
  },
];
