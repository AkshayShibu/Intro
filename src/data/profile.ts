export interface ProfileConfig {
  name: string;
  roleLine: string;
  location: string;
  email: string;
  phone: string;
  githubUrl: string;
  githubHandle: string;
  linkedinUrl: string;
  linkedinHandle: string;
  resumePdfPath: string;
  portraitPath: string;
  /**
   * Optional: Set a real form endpoint (e.g., Formspree URL) to enable direct
   * HTTP form submissions. When empty, the Contact section falls back to
   * opening the visitor's default mail client with prefilled fields.
   */
  contactFormEndpoint: string;
  hero: {
    heading: string;
    subheading: string;
    description: string;
  };
  about: {
    intro: string;
    paragraphs: string[];
    languages: Array<{ name: string; level: string }>;
  };
}

export const profile: ProfileConfig = {
  name: 'Akshay Shibu',
  roleLine: 'MCA Student & Part-Time Software Developer',
  location: 'Kochi, Kerala, India',
  // Verified from resume; update here anytime without touching component code
  email: 'akshayshibu215@gmail.com',
  phone: '+91 9745614191',
  githubUrl: 'https://github.com/AkshayShibu',
  githubHandle: 'AkshayShibu',
  linkedinUrl: 'https://linkedin.com/in/akshayshibu18',
  linkedinHandle: 'akshayshibu18',
  resumePdfPath: '/Akshay_Shibu_Resume.pdf',
  portraitPath: '/images/akshay-portrait.jpg',
  contactFormEndpoint: '',
  hero: {
    heading: "Hi, I'm Akshay Shibu.",
    subheading: 'Developer. Problem Solver. Continuous Learner.',
    description:
      'I build software applications, explore AI and machine learning, and work on practical engineering problems.',
  },
  about: {
    intro:
      "I'm a postgraduate computer applications student interested in building practical software solutions. I enjoy working on backend development, exploring artificial intelligence and machine learning, and solving technical problems through software engineering. I believe in learning by building and improving my skills through real-world projects.",
    paragraphs: [
      'Currently pursuing my Master of Computer Applications (MCA) at Rajagiri College of Social Sciences in Kalamassery after completing my BCA at Ilahia College of Arts and Science, I focus on turning core computer science concepts—data structures, relational modeling, and parallel computation—into working software.',
      'Alongside my coursework, I work part-time as a Software Developer at RLabZ on Rajagiri Recruits, a Django-based faculty recruitment platform. That experience has shaped how I write database models, handle migrations safely across branches, validate server-side workflows, and debug features end to end.',
      'Across personal and academic projects, I have worked on OpenMP parallel route planning over OpenStreetMap road networks, acoustic feature extraction with TensorFlow and Flask, role-based Django platforms, and predictive regression pipelines—always aiming for clean architecture and measurable behaviour.',
    ],
    languages: [
      { name: 'English', level: 'Fluent' },
      { name: 'Malayalam', level: 'Native' },
      { name: 'Hindi', level: 'Intermediate' },
    ],
  },
};
