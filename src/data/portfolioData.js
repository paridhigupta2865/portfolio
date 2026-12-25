/**
 * portfolioData.js
 * ----------------
 * Single source of truth for all resume content, project details,
 * technical skills, core areas of expertise, and window metadata.
 */

export const PROFILE = {
  name: 'Paridhi Gupta',
  // Profile picture inside public/ (keep leading "/")
  avatarPath: '/paridhi.jpeg',
  avatarFallback: '/profile-photo-placeholder.svg',
  // Google Drive direct download URL for CV.pdf
  resumeDriveUrl:
    'https://drive.google.com/uc?export=download&id=1MUDOi4K7N5z3YcSAZ9KRg8a_dA_0Spna',
  tagline: 'CSE Undergrad @ NIT Delhi • AI/ML & Full-Stack Developer',
  bio: 'Computer Science and Engineering undergraduate at the National Institute of Technology Delhi (2024–2028). Passionate about building end-to-end machine learning, deep learning, RAG, and full-stack software systems.',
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
    id: 'project-supplychain',
    title: 'SupplyChain Sentinel — AI-Driven Supply Chain Risk Intelligence',
    shortTitle: 'SupplyChain Sentinel',
    date: 'Featured',
    subtitle: 'AI Risk Prediction, SHAP Explainability, Graph Cascades & RAG Assistant',
    image: '/preview-supplychain.svg',
    accent: 'cyan',
    metrics: [
      { label: 'ROC-AUC', value: '0.8025' },
      { label: 'Precision', value: '80.38%' },
      { label: 'Latency', value: '2.26 ms' },
    ],
    description:
      'An end-to-end AI-powered supply chain intelligence platform built to predict supplier disruptions, identify cascading dependencies, detect inventory anomalies, and support data-driven decisions using ML, explainable AI, graph algorithms, and RAG.',
    highlights: [
      '2,400 synthetic records with 12 raw variables transformed into 27 model-ready features.',
      '0.8025 ROC-AUC, 80.38% precision, and 76.62% F1-score on held-out test data with 2.26 ms average local ML inference latency.',
      '35 REST API endpoints, 12 database tables, and 23 passing unit tests.',
      'Dependency network comprising 22 nodes and 14 directed edges for cascading disruption analysis.',
      '384-dimensional vector embeddings with HNSW indexing, hybrid retrieval, and modular support for 3 LLM provider adapters.',
    ],
    features: [
      'Predictive supplier disruption scoring using supervised machine learning with SHAP-based explanations.',
      'BFS-based cascading disruption & dependency analysis, plus Z-score anomaly detection and exponential smoothing demand forecasting.',
      'Conversational RAG assistant with document-grounded responses, source citations, and persistent chat history.',
      'JWT authentication, background document ingestion, SHA-256 deduplication, and TTL caching.',
    ],
    howToUse:
      'Create an account, explore the supplier risk dashboard, investigate individual supplier vulnerabilities, and visualize cascading disruptions through the dependency graph. Upload documents and ask the conversational AI assistant about supplier risks and anomalies.',
    scope:
      'Research and engineering prototype evaluated using synthetic supply chain data.',
    techStack: [
      'Python',
      'React 18',
      'FastAPI',
      'Tailwind CSS',
      'PostgreSQL',
      'pgvector',
      'SQLAlchemy',
      'Scikit-learn',
      'XGBoost',
      'SHAP',
      'Sentence Transformers',
      'Gemini',
      'Pytest',
      'Vercel',
      'Render',
      'Neon',
    ],
    github: 'https://github.com/paridhigupta2865/SupplyChain-Sentinel',
    liveDemo: 'https://supplychainsentinel.vercel.app',
  },
  {
    id: 'project-forensics',
    title: 'Image Forensics — Image Forgery Detection & Tamper Localization',
    shortTitle: 'Image Forensics',
    date: 'Featured',
    subtitle: 'Dual-Stream CNN Combining Spatial ResNet-18 & ELA/DCT Frequency Analysis',
    image: '/preview-forensics.svg',
    accent: 'pink',
    metrics: [
      { label: 'Accuracy', value: '77.5%' },
      { label: 'Parameters', value: '12.04M' },
      { label: 'CPU Latency', value: '35.6 ms' },
    ],
    description:
      'A deep learning digital image analysis platform that detects image manipulation and investigates potentially tampered regions using a dual-stream CNN combining spatial representations with frequency-domain forensic features.',
    highlights: [
      '12.04 million model parameters across a 48.27 MB trained model checkpoint.',
      '77.5% classification accuracy on a 40-image held-out synthetic evaluation set with 35.60 ms average CPU inference latency.',
      '576 fused feature channels (512 spatial channels from ResNet-18 + 64 forensic channels).',
      'Trained on 360 training and 80 validation multi-resolution samples (224, 320, 448 px) with JPEG quality augmentation (55–98).',
    ],
    features: [
      'Dual-stream CNN combining an ImageNet-pretrained frozen ResNet-18 backbone with a custom forensic feature extraction network.',
      'Error Level Analysis (ELA) and block-wise Discrete Cosine Transform (DCT) for compression and frequency-domain inspection.',
      'Multi-task architecture for authenticity classification, experimental tamper localization, confidence scores, and visual heatmaps served via Flask.',
    ],
    howToUse:
      'Upload an image through the web application to get an authenticity prediction, confidence score, and generated forensic heatmap highlighting potentially manipulated regions.',
    scope:
      'Experimental digital forensics prototype evaluated on synthetic data; predictions are not definitive evidence of image manipulation.',
    techStack: [
      'Python',
      'PyTorch',
      'ResNet-18',
      'CNN',
      'Transfer Learning',
      'ELA',
      'DCT',
      'NumPy',
      'Pillow',
      'Matplotlib',
      'Flask',
      'Gunicorn',
      'Render',
    ],
    github: 'https://github.com/paridhigupta2865/ImageForensics',
    liveDemo: 'https://image-forensics-01fa.onrender.com',
  },
  {
    id: 'project-sanskriti',
    title: 'Sanskriti Setu — Cultural Heritage Discovery & Travel Planning',
    shortTitle: 'Sanskriti Setu',
    date: 'Dec 2025',
    subtitle: 'Full-Stack Heritage Exploration, Interactive Maps, Gemini AI & Live Weather',
    image: '/preview-sanskriti.svg',
    accent: 'purple',
    metrics: [
      { label: 'Flask Routes', value: '12' },
      { label: 'DB Tables', value: '6' },
      { label: 'API Links', value: '3' },
    ],
    description:
      "A full-stack cultural heritage exploration and travel planning platform connecting users with India's rich historical landscape through geospatial maps, Gemini-powered assistance, live weather, and personalized itineraries.",
    highlights: [
      '12 Flask backend routes (including 4 JSON API endpoints) backed by 6 relational database tables.',
      '3 major external service integrations: Google Gemini, Leaflet/OpenStreetMap/CARTO, and Open-Meteo.',
      '8 seeded heritage destinations alongside 10 hotel and 9 restaurant records with SQLite and MySQL support.',
    ],
    features: [
      'Interactive geographical maps, multi-filter destination search, and nearby hotel & restaurant discovery.',
      'Gemini-powered cultural/travel assistant and live weather forecasts via Open-Meteo with resilient API fallbacks.',
      'Secure session authentication, personalized bookmarks, and persistent travel itineraries.',
    ],
    howToUse:
      'Explore heritage destinations on the interactive map or search filters, check live weather and nearby stays/dining, and sign in to bookmark destinations and organize travel itineraries.',
    techStack: [
      'Python',
      'Flask',
      'SQLAlchemy',
      'SQLite',
      'MySQL',
      'HTML',
      'CSS',
      'JavaScript',
      'Leaflet',
      'OpenStreetMap',
      'CARTO',
      'Gemini',
      'Open-Meteo',
      'Gunicorn',
      'Render',
    ],
    github: 'https://github.com/paridhigupta2865/Sanskriti-Setu',
    liveDemo: 'https://sanskriti-setu-h5hi.onrender.com',
  },
  {
    id: 'project-aegis',
    title: 'Aegis AI — Customer Churn Prediction',
    shortTitle: 'Aegis AI',
    date: 'Jun 2026',
    subtitle: 'End-to-End Predictive Churn Analytics & Flask Inference UI',
    image: '/preview-aegis.svg',
    accent: 'cyan',
    metrics: [
      { label: 'Accuracy', value: '81%' },
      { label: 'ROC-AUC', value: '0.86' },
      { label: 'Benchmarked', value: '3 Models' },
    ],
    description:
      'An end-to-end predictive analytics platform designed to identify customers at risk of churning, covering exploratory data analysis, preprocessing, model benchmarking, and web-based Flask inference.',
    highlights: [
      '81% classification accuracy and 0.86 ROC-AUC on customer churn evaluation.',
      'Benchmarked 3 supervised models (Logistic Regression, Random Forest, XGBoost), with XGBoost selected as best.',
      'End-to-end integration from feature engineering to interactive Flask web inference.',
    ],
    features: [
      'Exploratory data analysis, data cleaning, preprocessing, and feature engineering.',
      'Comparative evaluation of Logistic Regression, Random Forest, and XGBoost using classification metrics.',
      'Interactive Flask prediction interface for real-time customer retention risk scoring.',
    ],
    howToUse:
      'Clone the GitHub repository, set up the Python environment, launch the Flask app, and enter customer attributes in the UI to inspect churn risk predictions.',
    techStack: [
      'Python',
      'Pandas',
      'NumPy',
      'Scikit-learn',
      'XGBoost',
      'Matplotlib',
      'Flask',
      'Jupyter Notebook',
    ],
    github: 'https://github.com/paridhigupta2865/Aegis-AI-',
    liveDemo: null,
  },
  {
    id: 'project-drowsiness',
    title: 'Driver Drowsiness Detection — Intelligent Driver Monitoring',
    shortTitle: 'Drowsiness Detection',
    date: 'Prototype',
    subtitle: 'Real-Time Camera-Based Fatigue Monitoring with OpenCV',
    image: '/preview-drowsiness.svg',
    accent: 'emerald',
    metrics: [
      { label: 'Vision Engine', value: 'OpenCV' },
      { label: 'Capture', value: 'Real-Time' },
      { label: 'Sensors', value: 'Camera Only' },
    ],
    description:
      'A computer vision-based driver monitoring prototype that identifies visual indicators associated with driver fatigue through continuous, non-invasive camera frame analysis.',
    highlights: [
      'Non-invasive driver fatigue detection using standard or smartphone camera streams without wearable sensors.',
      'Continuous frame-level image processing and computer vision analysis in Python.',
    ],
    features: [
      'Continuous camera-based monitoring with smartphone camera integration for video acquisition.',
      'Frame-level image processing and computer vision detection of visual fatigue cues.',
      'Lightweight local execution for real-time road-safety experimentation.',
    ],
    howToUse:
      'Clone the GitHub repository, install the Python dependencies, configure a compatible camera or smartphone stream, and launch locally for live monitoring.',
    scope:
      'Collaborative academic prototype exploring camera-based driver monitoring; experimental and not a certified automotive safety system.',
    techStack: [
      'Python',
      'OpenCV',
      'Computer Vision',
      'Image Processing',
      'Video Processing',
      'Camera Integration',
    ],
    github: 'https://github.com/paridhigupta2865/Drowsiness-Detection-',
    liveDemo: null,
  },
];

export const SKILLS = [
  {
    category: 'Programming Languages',
    accent: 'cyan',
    items: ['C', 'C++', 'Python', 'Java', 'JavaScript', 'SQL'],
  },
  {
    category: 'Frontend Development',
    accent: 'purple',
    items: ['React.js', 'Vite', 'HTML5', 'CSS3', 'Tailwind CSS', 'Framer Motion', 'React Flow', 'Recharts'],
  },
  {
    category: 'Backend Development',
    accent: 'cyan',
    items: ['FastAPI', 'Flask', 'REST APIs', 'SQLAlchemy', 'Pydantic', 'JWT Authentication'],
  },
  {
    category: 'Machine Learning',
    accent: 'pink',
    items: ['Scikit-learn', 'XGBoost', 'Logistic Regression', 'Random Forest', 'Isolation Forest', 'Prophet', 'SHAP'],
  },
  {
    category: 'Deep Learning & Computer Vision',
    accent: 'pink',
    items: ['PyTorch', 'TensorFlow', 'OpenCV', 'MediaPipe', 'CNNs', 'ResNet-18', 'Transfer Learning', 'ELA', 'DCT'],
  },
  {
    category: 'Generative AI & NLP',
    accent: 'purple',
    items: ['RAG', 'Sentence Transformers', 'Vector Embeddings', 'Hybrid Retrieval', 'HNSW', 'Gemini API'],
  },
  {
    category: 'Data Science & Analytics',
    accent: 'cyan',
    items: ['NumPy', 'Pandas', 'SciPy', 'Matplotlib', 'Exploratory Data Analysis', 'Feature Engineering', 'Predictive Analytics'],
  },
  {
    category: 'Databases & Vector Storage',
    accent: 'emerald',
    items: ['PostgreSQL', 'MySQL', 'SQLite', 'pgvector'],
  },
  {
    category: 'Cloud & Deployment',
    accent: 'emerald',
    items: ['Vercel', 'Render', 'Neon', 'Gunicorn', 'Uvicorn'],
  },
  {
    category: 'Embedded Systems & IoT',
    accent: 'purple',
    items: ['Arduino', 'NodeMCU', 'ESP8266', 'RC522 RFID', 'Arduino IDE'],
  },
  {
    category: 'Geospatial Technologies',
    accent: 'emerald',
    items: ['Leaflet', 'OpenStreetMap', 'CARTO', 'Open-Meteo API'],
  },
  {
    category: 'Quantum Computing',
    accent: 'purple',
    items: ['Qiskit', 'Qiskit Aer', 'Quantum Circuit Simulation'],
  },
  {
    category: 'Developer Tools & Testing',
    accent: 'cyan',
    items: ['Git', 'GitHub', 'VS Code', 'Jupyter Notebook', 'Google Colab', 'Pytest', 'Swagger/OpenAPI'],
  },
  {
    category: 'Computer Science Fundamentals',
    accent: 'pink',
    items: ['Data Structures & Algorithms', 'Object-Oriented Programming', 'Operating Systems', 'DBMS', 'Computer Networks', 'Computer Architecture'],
  },
];

export const EXPERTISE = [
  'Artificial Intelligence & Machine Learning',
  'Deep Learning & Computer Vision',
  'Generative AI & Retrieval-Augmented Generation',
  'Full-Stack Software Development',
  'Backend Engineering & Database Systems',
  'Data Science & Predictive Analytics',
  'Embedded Systems & Hardware–Software Integration',
  'Algorithm Design & Problem Solving',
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
      'Connecting travelers with India’s cultural destinations through interactive geospatial discovery and AI-curated travel planning.',
    accent: 'cyan',
  },
  {
    title: 'AI for Public Health & Safety',
    subtitle: 'DAViSE Lab & Vision Prototypes',
    description:
      'Applying forecasting, anomaly detection, and real-time computer vision to public health outbreak alerts and intelligent driver monitoring.',
    accent: 'emerald',
  },
];

// Registry mapping every window ID to its title, dimensions, and default position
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
    defaultPos: { x: 160, y: 45 },
    width: 720,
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
    defaultPos: { x: 220, y: 35 },
    width: 720,
  },
  skills: {
    id: 'skills',
    title: 'Skills & Tech Stack',
    shortLabel: 'Skills',
    accent: 'pink',
    defaultPos: { x: 210, y: 50 },
    width: 720,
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
    defaultPos: { x: 260, y: 80 },
    width: 640,
  },
  'project-supplychain': {
    id: 'project-supplychain',
    title: 'SupplyChain Sentinel — Inspector',
    shortLabel: 'SupplyChain',
    accent: 'cyan',
    defaultPos: { x: 150, y: 40 },
    width: 720,
  },
  'project-forensics': {
    id: 'project-forensics',
    title: 'Image Forensics — Inspector',
    shortLabel: 'Image Forensics',
    accent: 'pink',
    defaultPos: { x: 175, y: 55 },
    width: 720,
  },
  'project-sanskriti': {
    id: 'project-sanskriti',
    title: 'Sanskriti Setu — Inspector',
    shortLabel: 'Sanskriti Setu',
    accent: 'purple',
    defaultPos: { x: 200, y: 65 },
    width: 720,
  },
  'project-aegis': {
    id: 'project-aegis',
    title: 'Aegis AI — Inspector',
    shortLabel: 'Aegis AI',
    accent: 'cyan',
    defaultPos: { x: 225, y: 75 },
    width: 700,
  },
  'project-drowsiness': {
    id: 'project-drowsiness',
    title: 'Driver Drowsiness — Inspector',
    shortLabel: 'Drowsiness AI',
    accent: 'emerald',
    defaultPos: { x: 250, y: 85 },
    width: 700,
  },
};
