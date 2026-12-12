export interface AchievementItem {
  id: string;
  title: string;
  organization: string;
  periodOrScore: string;
  category: 'Leadership' | 'Hackathon' | 'Academic';
  description: string;
}

export const achievements: AchievementItem[] = [
  {
    id: 'yip-rep',
    title: 'Young Innovators Programme (YIP) – Class Representative',
    organization: 'Undergraduate Leadership',
    periodOrScore: 'BCA (2022–2025)',
    category: 'Leadership',
    description:
      'Served as YIP Undergraduate Class Representative—assisting with participant screening, pitch-related activities, and coordination among students and participants.',
  },
  {
    id: 'ibm-hackathon-vortex',
    title: 'IBM Hackathon – Vortex Project Participation',
    organization: 'IBM Hackathon',
    periodOrScore: 'Team Project',
    category: 'Hackathon',
    description:
      'Collaborated on building Vortex, an AI-assisted project management application in Django focused on task generation, workload balancing, and project tracking.',
  },
  {
    id: 'mca-rajagiri',
    title: 'Master of Computer Applications (MCA)',
    organization: 'Rajagiri College of Social Sciences, Kalamassery',
    periodOrScore: '2025–2027 · CGPA 8.4 (current)',
    category: 'Academic',
    description:
      'Currently pursuing postgraduate studies in Computer Applications with a focus on backend systems, parallel computing, and machine learning.',
  },
  {
    id: 'bca-ilahia',
    title: 'Bachelor of Computer Applications (BCA)',
    organization: 'Ilahia College of Arts and Science',
    periodOrScore: '2022–2025 · CGPA 7.45',
    category: 'Academic',
    description:
      'Completed undergraduate degree in Computer Applications, building full-stack projects including the Inkwave e-library platform.',
  },
  {
    id: 'class-12',
    title: 'Class XII Academic Achievement – 93%',
    organization: "St. Peter's HSS, Kolenchery",
    periodOrScore: '93% Aggregate',
    category: 'Academic',
    description: 'Achieved 93% aggregate in Higher Secondary (Class XII) examinations.',
  },
  {
    id: 'class-10',
    title: 'Class X Academic Achievement – 90%',
    organization: 'Mahatma Gandhi Public School, Chottanikkara (CBSE)',
    periodOrScore: '90% Aggregate',
    category: 'Academic',
    description: 'Achieved 90% aggregate in CBSE Class X board examinations.',
  },
];
