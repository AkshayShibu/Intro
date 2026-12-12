export interface SkillCategory {
  id: string;
  title: string;
  subtitle: string;
  iconName: 'code' | 'globe' | 'layers' | 'database' | 'wrench' | 'cpu';
  items: string[];
}

export const skillCategories: SkillCategory[] = [
  {
    id: 'programming',
    title: 'Programming',
    subtitle: 'Core languages used across systems, web, and ML projects',
    iconName: 'code',
    items: ['Python', 'Java', 'C', 'C++', 'PHP', 'JavaScript', 'SQL'],
  },
  {
    id: 'web-development',
    title: 'Web Development',
    subtitle: 'Markup, styling, and backend API integration',
    iconName: 'globe',
    items: ['HTML', 'CSS', 'REST APIs', 'AJAX', 'Bootstrap'],
  },
  {
    id: 'frameworks',
    title: 'Frameworks & Libraries',
    subtitle: 'Web frameworks, ML toolkits, and acoustic/desktop libraries',
    iconName: 'layers',
    items: ['Django', 'Flask', 'TensorFlow', 'Scikit-learn', 'Parselmouth', 'Nolds', 'Java Swing / JDBC'],
  },
  {
    id: 'databases',
    title: 'Databases',
    subtitle: 'Relational schema design, querying, and ORM modeling',
    iconName: 'database',
    items: ['MySQL', 'SQLite', 'PostgreSQL', 'Oracle (JDBC)'],
  },
  {
    id: 'tools',
    title: 'Tools',
    subtitle: 'Version control, editors, and development environments',
    iconName: 'wrench',
    items: ['Git', 'GitHub', 'VS Code', 'Android Studio'],
  },
  {
    id: 'concepts',
    title: 'Technical Concepts',
    subtitle: 'Engineering foundations and analytical areas',
    iconName: 'cpu',
    items: [
      'Data Structures and Algorithms',
      'Object-Oriented Programming',
      'Backend Development',
      'Parallel Computing',
      'Machine Learning',
      'Data Analysis',
    ],
  },
];
