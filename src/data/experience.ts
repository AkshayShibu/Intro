export interface ExperienceEntry {
  id: string;
  role: string;
  organization: string;
  type: string;
  period: string;
  location: string;
  summary: string;
  responsibilities: string[];
  associatedProject: {
    name: string;
    status: string;
    domain: string;
    stack: string[];
    description: string;
    engineeringFocus: string[];
  };
}

export const experience: ExperienceEntry[] = [
  {
    id: 'rlabz-software-dev',
    role: 'Part-time Software Developer',
    organization: 'RLabZ',
    type: 'Part-Time',
    period: '2026 – Present',
    location: 'Kochi, Kerala',
    summary:
      'Contributing to a collaborative development team building a Django-based web application against a structured requirements specification.',
    responsibilities: [
      'Backend development for the Job Posting and Skills module in Django.',
      'Designing relational database models and maintaining backward-compatible schema migrations.',
      'Implementing server-side validation and department-related workflow logic.',
      'Building many-to-many skill tagging relationships for job postings and applicant matching.',
      'Collaborating via Git pull-request workflows—branching per module, rebasing onto main, reviewing PRs, and regenerating migrations cleanly before merge.',
      'End-to-end functional testing and debugging from an end-user perspective before opening pull requests.',
    ],
    associatedProject: {
      name: 'Rajagiri Recruits',
      status: 'In Development',
      domain: 'Faculty Recruitment Web Application',
      stack: ['Python', 'Django', 'Django ORM', 'SQLite / Relational DB', 'Git PR Workflow'],
      description:
        'A faculty recruitment management application where I own the Job Posting and Skills module, ensuring clean data integrity, reliable server-side validation, and smooth integration with adjacent recruitment modules.',
      engineeringFocus: [
        'Owned module: Job Posting and Skills',
        'Many-to-many skill tagging & department scoping',
        'Migration hygiene & rebase-before-merge workflow',
        'Defect tracing through manual end-to-end verification',
      ],
    },
  },
];
