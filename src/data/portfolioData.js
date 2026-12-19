/**
 * portfolioData.js
 * ----------------
 * Single source of truth for all resume content, project details,
 * skills, experience, and window metadata.
 * Keeping data separate from UI makes it super easy to update your portfolio!
 */

export const PROFILE = {
  name: 'Paridhi Gupta',
  // ============================================================================
  // 📸 ADD YOUR PROFILE PICTURE HERE:
  // Step 1: Copy your image file (e.g. "paridhi.jpg") into:
  //         paridhi-os-portfolio/public/paridhi.jpg
  // Step 2: Change `avatarPath` below to '/paridhi.jpg' (keep the leading "/")
  // ============================================================================

  tagline: 'CSE Undergrad @ NIT Delhi • ML Researcher • Full-Stack Developer',
  bio: 'Computer Science and Engineering undergraduate at the National Institute of Technology Delhi (2024–2028). Passionate about building end-to-end machine learning pipelines, full-stack web platforms, and AI systems for public health and cultural discovery.',
  avatarPath: '/paridhi.jpeg',
  avatarFallback: '/profile-photo-placeholder.svg',
  resumeDriveUrl: 'https://drive.google.com/uc?export=download&id=1MUDOi4K7N5z3YcSAZ9KRg8a_dA_0Spna',
  email: 'paridhigupta285@gmail.com',
  phone: '+91 9882813565',
  linkedin: 'https://www.linkedin.com/in/paridhi-gupta-021099360/',
  github: 'https://github.com/paridhigupta2865',
  education: {
    institution: 'National Institute of Technology Delhi',
    degree: 'Bachelor of Technology — Computer Science and Engineering',
    duration: 'Aug 2024 – Aug 2028',
    cgpa: '7.62',
    coursework: [
      'Data Structures & Algorithms',
      'Operating Systems',
      'Database Management Systems',
      'Artificial Intelligence',
      'Data Mining',
      'Computer Networks',
      'Computer Organization & Architecture',
      'Software Engineering',
      'Linear Algebra',
      'Probability & Statistics',
      'Discrete Mathematics',
    ],
  },

};

export const EXPERIENCE = [
  {
    id: 'davise-lab',
    organization: 'DAViSE Lab (Data Analytics & Visual Science Engineering)',
    role: 'Research Intern — Summer Internship 2.0',
    duration: 'Jun 2026 – Jul 2026',
    badge: 'Patent Under Processing',
    accent: 'cyan',
    highlights: [
      'Selected for Summer Internship 2.0 to develop an end-to-end disease outbreak detection system using handwritten medical prescriptions.',
      'Developing a modular backend pipeline for prescription digitization, data processing, secure database integration, and outbreak prediction using Python, XGBoost, Prophet, and Isolation Forest.',
      'Collaborating with a 5-member cross-functional research team to validate model outputs against public health datasets, improving alert precision by 30%.',
      'Patent under processing.',
    ],
    tags: ['Python', 'XGBoost', 'Prophet', 'Isolation Forest', 'Backend Pipeline'],
  },
  {
    id: 'alphaz',
    organization: 'AlphaZ — Literary Club, NIT Delhi',
    role: 'Deputy General Secretary',
    duration: 'Sep 2024 – Present',
    badge: 'Leadership & Design',
    accent: 'purple',
    highlights: [
      'Coordinated club events and authored official social media content and formal communication records.',
      'Designed graphic assets, posters, and promotional content for club events and social media campaigns.',
    ],
    tags: ['Event Coordination', 'Editorial Writing', 'Graphic Design', 'Figma', 'Canva'],
  },
];

export const PROJECTS = [
  {
    id: 'project-aegis',
    title: 'Aegis AI — Customer Churn Prediction & Analysis Platform',
    shortTitle: 'Aegis AI',
    date: 'Jun 2026',
    subtitle: 'End-to-End Machine Learning Churn Prediction Pipeline',
    image: '/preview-aegis.svg',
    accent: 'cyan',
    metrics: [
      { label: 'Best Accuracy', value: '81%' },
      { label: 'ROC-AUC Score', value: '0.86' },
      { label: 'Best Model', value: 'XGBoost' },
    ],
    description:
      'An end-to-end customer churn prediction and analysis web platform built with Python, Flask, Scikit-learn, and XGBoost, enabling real-time churn predictions through an interactive interface.',
    highlights: [
      'Developed an end-to-end customer churn prediction system using Python, Flask, Scikit-learn, and XGBoost.',
      'Built a complete ML pipeline covering data preprocessing, feature engineering, model training, evaluation, and real-time prediction via a web UI.',
      'Benchmarked Logistic Regression, Random Forest, and XGBoost using Accuracy and ROC-AUC, with XGBoost achieving 81% Accuracy and 0.86 ROC-AUC.',
    ],
    techStack: ['Python', 'Flask', 'Scikit-learn', 'XGBoost', 'Pandas', 'NumPy'],
    github: 'https://github.com/paridhigupta2865/Aegis-AI-',
    liveDemo: null,
  },
  {
    id: 'project-sanskriti',
    title: 'Sanskriti Setu',
    shortTitle: 'Sanskriti Setu',
    date: 'Dec 2025',
    subtitle: 'Full-Stack Heritage & Tourist-Guide Connectivity Platform',
    image: '/preview-sanskriti.svg',
    accent: 'purple',
    metrics: [
      { label: 'UNESCO Sites', value: '44' },
      { label: 'Indexed Sites', value: '42+' },
      { label: 'AI Engine', value: 'Gemini' },
    ],
    description:
      'A full-stack platform connecting travelers with India’s 44 UNESCO World Heritage Sites, featuring AI-curated itineraries, interactive OpenStreetMap routing, and live weather forecasts.',
    highlights: [
      'Developed a full-stack tourist-guide connectivity platform for the 44 UNESCO World Heritage Sites in India using Flask, SQLAlchemy, JavaScript, and MySQL, supporting 42+ heritage sites with session-based auth and user favorites.',
      'Integrated Google Gemini for personalized trip itineraries, Leaflet.js / OpenStreetMap for interactive maps, and Open-Meteo API for live weather forecasting.',
      'Designed a responsive UI and deployed on Render using Gunicorn with automated GitHub deployment pipelines.',
    ],
    techStack: ['Flask', 'SQLAlchemy', 'JavaScript', 'MySQL', 'Google Gemini', 'Leaflet.js', 'Open-Meteo API'],
    github: 'https://github.com/paridhigupta2865/Sanskriti-Setu',
    liveDemo: 'https://sanskriti-setu-h5hi.onrender.com',
  },
];

export const SKILLS = [
  {
    category: 'Programming Languages',
    accent: 'cyan',
    items: ['C', 'C++', 'Python', 'JavaScript', 'SQL'],
  },
  {
    category: 'Web & Backend Development',
    accent: 'purple',
    items: ['HTML', 'CSS', 'Flask', 'API Development', 'Backend Development'],
  },
  {
    category: 'Databases',
    accent: 'emerald',
    items: ['MySQL', 'PostgreSQL'],
  },
  {
    category: 'ML Frameworks & Libraries',
    accent: 'pink',
    items: ['TensorFlow', 'Scikit-learn', 'XGBoost', 'Prophet', 'NumPy', 'Pandas'],
  },
  {
    category: 'Tools & Platforms',
    accent: 'cyan',
    items: ['GitHub', 'Google Colab', 'Anaconda', 'Arduino IDE', 'MATLAB', 'Figma', 'Canva'],
  },
  {
    category: 'Software Engineering',
    accent: 'purple',
    items: ['Object-Oriented Programming', 'Debugging', 'Unit Testing', 'Code Review'],
  },
];

export const CERTIFICATIONS = [
  {
    title: 'Machine Learning Specialization',
    issuer: 'Andrew Ng — Coursera',
    url: 'https://drive.google.com/file/d/1Bcr3iKQTX4NX7lDQVqsf9XkGh-q-W9Lt/view?usp=drive_link',
  },
];

export const BEYOND_TECH = [
  {
    title: 'Literary Writing & Editorial Leadership',
    subtitle: 'AlphaZ Literary Club • NIT Delhi',
    description:
      'Serving as Deputy General Secretary—authoring official communications, shaping editorial voice, and coordinating campus literary events.',
    accent: 'purple',
  },
  {
    title: 'Graphic Design & Visual Storytelling',
    subtitle: 'Figma • Canva • Campaign Assets',
    description:
      'Designing event posters, visual identities, and promotional social media assets that blend clean typography with engaging layouts.',
    accent: 'pink',
  },
  {
    title: 'Indian Cultural Heritage & Exploration',
    subtitle: 'Inspired Sanskriti Setu',
    description:
      'Documenting India’s 44 UNESCO World Heritage Sites and building digital bridges between travelers, history, and local guides.',
    accent: 'cyan',
  },
  {
    title: 'AI for Public Health & Social Good',
    subtitle: 'DAViSE Lab Research',
    description:
      'Applying time-series forecasting and anomaly detection to handwritten prescription data to improve disease outbreak alerts.',
    accent: 'emerald',
  },
];

// Metadata for every window that can be opened from Desktop Icons, Taskbar, or Knowledge Network
export const WINDOW_META = {
  about: {
    id: 'about',
    title: 'About Me — Paridhi.exe',
    shortLabel: 'About Me',
    accent: 'cyan',
    defaultPos: { x: 140, y: 45 },
    width: 640,
  },
  projects: {
    id: 'projects',
    title: 'Projects Explorer',
    shortLabel: 'Projects',
    accent: 'purple',
    defaultPos: { x: 190, y: 70 },
    width: 680,
  },
  'resume-prompt': {
    id: 'resume-prompt',
    title: 'CV.pdf — Open Options',
    shortLabel: 'CV.pdf',
    accent: 'cyan',
    defaultPos: { x: 340, y: 170 },
    width: 360,
    height: 'auto',
  },
  resume: {
    id: 'resume',
    title: 'Resume Viewer — CV.pdf',
    shortLabel: 'Resume',
    accent: 'cyan',
    defaultPos: { x: 230, y: 35 },
    width: 720,
  },
  skills: {
    id: 'skills',
    title: 'Skills & Tech Stack',
    shortLabel: 'Skills',
    accent: 'pink',
    defaultPos: { x: 260, y: 80 },
    width: 660,
  },
  experience: {
    id: 'experience',
    title: 'Experience Timeline',
    shortLabel: 'Experience',
    accent: 'emerald',
    defaultPos: { x: 210, y: 60 },
    width: 660,
  },
  'beyond-tech': {
    id: 'beyond-tech',
    title: 'Beyond Tech & Interests',
    shortLabel: 'Beyond Tech',
    accent: 'purple',
    defaultPos: { x: 280, y: 90 },
    width: 640,
  },
  'project-aegis': {
    id: 'project-aegis',
    title: 'Aegis AI — Project Inspector',
    shortLabel: 'Aegis AI',
    accent: 'cyan',
    defaultPos: { x: 170, y: 50 },
    width: 700,
  },
  'project-sanskriti': {
    id: 'project-sanskriti',
    title: 'Sanskriti Setu — Project Inspector',
    shortLabel: 'Sanskriti Setu',
    accent: 'purple',
    defaultPos: { x: 210, y: 75 },
    width: 700,
  },
};
