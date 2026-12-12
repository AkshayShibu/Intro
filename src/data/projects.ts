export type ProjectCategory =
  | 'Systems & Parallel'
  | 'AI / ML'
  | 'Web Applications'
  | 'Desktop & Java';

export interface KochiBenchmarkData {
  kind: 'kochi-benchmark';
  serialSeconds: number;
  parallel4ThreadsSeconds: number;
  speedup: number;
  totalQueries: number;
  verificationQueries: number;
  verificationMismatches: number;
  graphScaleLabel: string;
  disclaimer: string;
}

export interface RegressionComparisonData {
  kind: 'regression-comparison';
  datasetRecords: number;
  models: Array<{
    name: string;
    r2: number;
    mae: number;
  }>;
  disclaimer: string;
}

export type ProjectVisualization = KochiBenchmarkData | RegressionComparisonData;

export interface ProjectItem {
  id: string;
  title: string;
  tagline: string;
  category: ProjectCategory;
  featured?: boolean;
  shortDescription: string;
  fullDescription: string;
  technologies: string[];
  features: string[];
  contribution: string;
  thumbnail: string;
  gallery?: Array<{
    src: string;
    caption: string;
  }>;
  githubUrl?: string;
  liveDemoUrl?: string;
  contextLabel: string;
  disclaimer?: string;
  visualization?: ProjectVisualization;
}

export const projectCategories: Array<'All' | ProjectCategory> = [
  'All',
  'Systems & Parallel',
  'AI / ML',
  'Web Applications',
  'Desktop & Java',
];

export const projects: ProjectItem[] = [
  {
    id: 'kochi-parallel-route-planning',
    title: 'Kochi Parallel Route Planning System',
    tagline: 'Parallel OpenMP shortest-path solver on OpenStreetMap road networks',
    category: 'Systems & Parallel',
    featured: true,
    shortDescription:
      'A C++ and OpenMP parallel shortest-path route planning system over Kochi OpenStreetMap road-network data with a Flask visualization dashboard.',
    fullDescription:
      'Designed to evaluate parallelization strategies for shortest-path routing on real road-network graphs extracted from OpenStreetMap for Kochi (25,588 nodes and 59,968 edges in the simulator view). Compares a baseline serial Dijkstra solver against OpenMP multi-query parallel execution (static and dynamic scheduling) and a level-synchronous single-query approach, paired with a Flask web interface for route inspection and thread-level performance analysis.',
    technologies: ['C++', 'OpenMP', 'Python', 'Flask', 'OpenStreetMap'],
    features: [
      'Serial Dijkstra baseline implementation for deterministic shortest-path verification.',
      'OpenMP multi-query parallel processing across CPU threads with static and dynamic scheduling comparison.',
      'Single-query parallel processing using a level-synchronous frontier approach.',
      'Flask dashboard for interactive Kochi road-network route visualization and core utilization view.',
      'Side-by-side serial vs. parallel execution comparison and thread-level speedup analysis.',
    ],
    contribution:
      'Implemented and benchmarked the Multi-Query OpenMP parallel solver (static vs. dynamic scheduling across pinned CPU cores), verified route correctness against serial Dijkstra outputs, and integrated benchmark reporting into the Flask simulation dashboard.',
    thumbnail: '/images/kochi-simulator.png',
    gallery: [
      {
        src: '/images/kochi-simulator.png',
        caption: 'Multi-Query OpenMP simulator dashboard showing Kochi graph (25,588 nodes / 59,968 edges) and per-core execution.',
      },
      {
        src: '/images/kochi-benchmarks.png',
        caption: 'Recorded thread scaling plots: execution time (s), speedup (T1/Tp), and efficiency (S/p) across 1–8 threads.',
      },
      {
        src: '/images/kochi-routes.png',
        caption: 'Computed shortest-path routes rendered across the Kochi OpenStreetMap road network.',
      },
    ],
    contextLabel: 'MCA Systems & Parallel Computing',
    visualization: {
      kind: 'kochi-benchmark',
      serialSeconds: 0.797,
      parallel4ThreadsSeconds: 0.195,
      speedup: 4.1,
      totalQueries: 2000,
      verificationQueries: 50,
      verificationMismatches: 0,
      graphScaleLabel: '25,588 nodes / 59,968 edges (Kochi road network)',
      disclaimer:
        'Metrics reflect the recorded 2,000-query benchmark environment and 50-query verification run, not universal hardware guarantees.',
    },
  },
  {
    id: 'parkinsons-voice-detection',
    title: "Parkinson's Voice Detection System",
    tagline: 'Acoustic feature extraction & TensorFlow ANN binary classifier',
    category: 'AI / ML',
    featured: true,
    shortDescription:
      'An academic machine learning application that extracts 22 acoustic features from voice recordings and classifies potential Parkinson’s disease indicators.',
    fullDescription:
      'An end-to-end machine learning inference pipeline built around vocal biomarker analysis. Audio recordings are processed using Parselmouth and Nolds to extract 22 acoustic and nonlinear features, normalized through a fitted scaler, evaluated by a TensorFlow Artificial Neural Network binary classifier, and served through a Flask web interface with prediction confidence output.',
    technologies: ['Python', 'TensorFlow', 'Flask', 'Parselmouth', 'Nolds', 'Scikit-learn'],
    features: [
      'Automated audio signal preprocessing and vocal feature extraction.',
      'Computation of 22 acoustic features (fundamental frequency, jitter, shimmer, HNR/NHR, RPDE, DFA, PPE).',
      'Artificial Neural Network (ANN) binary classifier trained in TensorFlow.',
      'End-to-end inference pipeline: feature extraction, feature scaling, prediction, and confidence scoring.',
      'Interactive Flask web interface for submitting voice samples and inspecting outputs.',
    ],
    contribution:
      'Built the deep-learning binary classifier and wrote the full inference pipeline—connecting Parselmouth/Nolds acoustic extraction, Scikit-learn scaling, TensorFlow model prediction, and Flask API/UI serving.',
    thumbnail: '/images/parkinsons-preview.svg',
    contextLabel: 'Academic ML Project',
    disclaimer:
      'Academic machine learning prototype for research and educational demonstration only—not a clinically validated diagnostic tool.',
  },
  {
    id: 'vortex-ai-project-management',
    title: 'Vortex – AI-Powered Project Management',
    tagline: 'IBM Hackathon project for AI-assisted task generation & workload balancing',
    category: 'AI / ML',
    featured: true,
    shortDescription:
      'An IBM hackathon web application exploring AI-assisted task breakdown, team workload balancing, and sprint tracking built with Django.',
    fullDescription:
      'Developed during an IBM hackathon to explore how AI integration can streamline software project coordination. Vortex assists teams by breaking project goals into structured tasks, balancing workload distribution across contributors, and tracking progress inside a unified Django workspace.',
    technologies: ['Python', 'Django', 'AI Integration', 'HTML', 'CSS'],
    features: [
      'AI-assisted task generation from high-level project objectives.',
      'Workload balancing view to distribute tasks evenly across team members.',
      'Centralized project tracking and status updates.',
      'Team collaboration workflows built on Django’s backend architecture.',
    ],
    contribution:
      'Worked on Django backend architecture, task management data models, and AI integration workflows to connect automated task generation with team tracking.',
    thumbnail: '/images/vortex-preview.svg',
    contextLabel: 'IBM Hackathon Project',
  },
  {
    id: 'orvba',
    title: 'ORVBA – Online Roadside Vehicle Breakdown Assistance',
    tagline: 'Multi-role Django platform connecting drivers with mechanics & fuel providers',
    category: 'Web Applications',
    featured: true,
    shortDescription:
      'A full-stack Django web application connecting stranded motorists with verified mechanics, fuel providers, and administrators through role-based workflows.',
    fullDescription:
      'ORVBA streamlines emergency roadside assistance by organizing requests across four distinct user roles—Users, Mechanics, Fuel Providers, and Administrators. Built with Python, Django, and SQLite, the platform manages authentication, service-request routing, status updates, and role-based access control via the Django ORM.',
    technologies: ['Python', 'Django', 'SQLite', 'HTML', 'CSS', 'JavaScript'],
    features: [
      'Four-role architecture: Users, Mechanics, Fuel Providers, and Administrators.',
      'Role-based access control and authentication implemented with Django ORM.',
      'End-to-end breakdown and fuel assistance request workflows.',
      'Admin oversight dashboard for service provider approvals and platform management.',
    ],
    contribution:
      'Designed the relational database models, implemented role-based authentication and request workflows in Django, and built the responsive frontend views.',
    thumbnail: '/images/orvba-home.png',
    gallery: [
      {
        src: '/images/orvba-home.png',
        caption: 'ORVBA landing page with quick access to user/provider login and admin portal.',
      },
    ],
    githubUrl: 'https://github.com/AkshayShibu/ORVBA',
    contextLabel: 'Full-Stack Web Application',
  },
  {
    id: 'inkwave',
    title: 'Inkwave – E-Library and Publishing Platform',
    tagline: 'Three-role digital library & emerging-author publishing portal',
    category: 'Web Applications',
    featured: true,
    shortDescription:
      'A PHP and MySQL web platform providing free eBook reading for users and a manuscript publishing workflow for emerging authors.',
    fullDescription:
      'Built as my BCA capstone project at Ilahia College of Arts and Science, Inkwave bridges readers and emerging writers through three dedicated modules: Admin, Author, and User. Readers can browse, filter by genre, download eBooks, and submit ratings, reviews, or complaints, while authors upload manuscripts and track feedback under admin moderation.',
    technologies: ['PHP', 'MySQL', 'Bootstrap', 'AJAX', 'JavaScript', 'HTML', 'CSS'],
    features: [
      'Three-module architecture (Admin, Author, User) backed by a normalized MySQL schema.',
      'Dynamic AJAX-powered district and place dropdown selection (AjaxPlace.php) during registration.',
      'Author manuscript upload, book cover attachment, and reader review monitoring.',
      'Reader book discovery by genre, free eBook downloads, 5-star ratings, reviews, and complaint tracking.',
      'Admin moderation for author verification, book approvals, genre management, and complaint replies.',
    ],
    contribution:
      'Developed the PHP/MySQL backend, normalized 9 relational tables (admin, author, book, genre, district, place, rating, review, complaint, user), implemented AJAX location filtering, and integrated the Bootstrap UI.',
    thumbnail: '/images/inkwave-preview.svg',
    contextLabel: 'BCA Capstone Project',
  },
  {
    id: 'bike-sharing-demand-prediction',
    title: 'Bike-Sharing Demand Prediction',
    tagline: 'Comparative regression modeling on 7,689 hourly demand records',
    category: 'AI / ML',
    shortDescription:
      'A comparative machine learning study evaluating Linear Regression against Random Forest across 7,689 hourly bike-sharing records.',
    fullDescription:
      'Built in Python with Scikit-learn to forecast hourly bike-sharing demand and analyze non-linear feature interactions. Evaluated Linear Regression as a baseline against an ensemble Random Forest regressor across 7,689 hourly records, observing substantial gains in explained variance and error reduction.',
    technologies: ['Python', 'Scikit-learn', 'Data Analysis'],
    features: [
      'Data preprocessing and feature evaluation across 7,689 hourly records.',
      'Baseline Linear Regression modeling (R² = 0.394, MAE = 106.76).',
      'Random Forest regression modeling (R² = 0.935, MAE = 29.17).',
      'Comparative error analysis using R² and Mean Absolute Error metrics.',
    ],
    contribution:
      'Prepared the hourly dataset, trained and evaluated both regression models in Scikit-learn, and analyzed the performance gap between linear and tree-ensemble approaches.',
    thumbnail: '/images/bikesharing-preview.svg',
    contextLabel: 'Applied Data Analysis',
    visualization: {
      kind: 'regression-comparison',
      datasetRecords: 7689,
      models: [
        { name: 'Random Forest', r2: 0.935, mae: 29.17 },
        { name: 'Linear Regression', r2: 0.394, mae: 106.76 },
      ],
      disclaimer:
        'Metrics recorded on the 7,689-record hourly evaluation dataset used in the study.',
    },
  },
  {
    id: 'facility-management-system',
    title: 'Facility Management System',
    tagline: 'Java Swing desktop application with Oracle RDBMS via JDBC',
    category: 'Desktop & Java',
    shortDescription:
      'A desktop facility management application built with Java Swing and connected to an Oracle relational database through JDBC.',
    fullDescription:
      'A structured object-oriented desktop software system built using Java Swing for the graphical user interface and JDBC for direct transactional connectivity with an Oracle database.',
    technologies: ['Java', 'Java Swing', 'JDBC', 'Oracle', 'SQL'],
    features: [
      'Desktop GUI built with Java Swing components and event-driven forms.',
      'Relational data persistence powered by Oracle Database.',
      'Structured CRUD operations implemented through JDBC connectivity.',
    ],
    contribution:
      'Designed the desktop interface screens, wrote the JDBC data-access layer, and integrated Oracle database tables for persistent facility records.',
    thumbnail: '/images/facility-preview.svg',
    contextLabel: 'Desktop Application',
  },
];

/*
 * ============================================================================
 * FUTURE PROJECTS TEMPLATE (Add entries to `projects` above once verified)
 * ============================================================================
 * Potential entries ready to be populated after verification:
 * - Facial Emotion Recognition
 * - ESP32 Temperature Monitoring
 *
 * Example:
 * {
 *   id: 'facial-emotion-recognition',
 *   title: 'Facial Emotion Recognition',
 *   tagline: '...',
 *   category: 'AI / ML',
 *   shortDescription: '...',
 *   fullDescription: '...',
 *   technologies: ['Python', 'TensorFlow'],
 *   features: ['...'],
 *   contribution: '...',
 *   thumbnail: '/images/your-thumbnail.png',
 *   contextLabel: 'Computer Vision',
 * }
 */
