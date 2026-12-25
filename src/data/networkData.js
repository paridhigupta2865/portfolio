/**
 * networkData.js
 * --------------
 * Nodes and edges for the interactive React Flow Knowledge Network.
 * Each node maps to a `targetWindowId` so clicking any node opens the
 * EXACT same window as clicking a Desktop Icon or Project Explorer card.
 */

export const INITIAL_NODES = [
  // Central Identity Node
  {
    id: 'hub-paridhi',
    type: 'neonNode',
    position: { x: 430, y: 15 },
    data: {
      label: 'Paridhi Gupta',
      category: 'CORE IDENTITY',
      subtitle: 'B.Tech CSE @ NIT Delhi',
      accent: 'cyan',
      targetWindowId: 'about',
    },
  },

  // Experience & Skill Cluster Hubs (Row 2)
  {
    id: 'exp-davise',
    type: 'neonNode',
    position: { x: 70, y: 155 },
    data: {
      label: 'DAViSE Lab',
      category: 'EXPERIENCE',
      subtitle: 'Research Intern • Outbreak AI',
      accent: 'emerald',
      targetWindowId: 'experience',
    },
  },
  {
    id: 'skill-ml-rag',
    type: 'neonNode',
    position: { x: 310, y: 155 },
    data: {
      label: 'ML, SHAP & GenAI RAG',
      category: 'SKILLS',
      subtitle: 'XGBoost • pgvector • Gemini',
      accent: 'cyan',
      targetWindowId: 'skills',
    },
  },
  {
    id: 'skill-cv-dl',
    type: 'neonNode',
    position: { x: 550, y: 155 },
    data: {
      label: 'Deep Learning & CV',
      category: 'SKILLS',
      subtitle: 'PyTorch • ResNet-18 • OpenCV',
      accent: 'pink',
      targetWindowId: 'skills',
    },
  },
  {
    id: 'exp-alphaz',
    type: 'neonNode',
    position: { x: 790, y: 155 },
    data: {
      label: 'AlphaZ Club',
      category: 'EXPERIENCE',
      subtitle: 'Deputy Gen Sec • Design & Writing',
      accent: 'purple',
      targetWindowId: 'experience',
    },
  },

  // All 5 Featured Projects (Row 3)
  {
    id: 'proj-supplychain',
    type: 'neonNode',
    position: { x: 20, y: 325 },
    data: {
      label: 'SupplyChain Sentinel',
      category: 'PROJECT',
      subtitle: '0.8025 AUC • FastAPI + RAG',
      accent: 'cyan',
      targetWindowId: 'project-supplychain',
    },
  },
  {
    id: 'proj-aegis',
    type: 'neonNode',
    position: { x: 230, y: 325 },
    data: {
      label: 'Aegis AI',
      category: 'PROJECT',
      subtitle: '81% Acc • 0.86 ROC-AUC Churn ML',
      accent: 'cyan',
      targetWindowId: 'project-aegis',
    },
  },
  {
    id: 'proj-forensics',
    type: 'neonNode',
    position: { x: 440, y: 325 },
    data: {
      label: 'Image Forensics',
      category: 'PROJECT',
      subtitle: 'Dual-Stream CNN • ELA + DCT',
      accent: 'pink',
      targetWindowId: 'project-forensics',
    },
  },
  {
    id: 'proj-drowsiness',
    type: 'neonNode',
    position: { x: 650, y: 325 },
    data: {
      label: 'Drowsiness Detection',
      category: 'PROJECT',
      subtitle: 'OpenCV Real-Time Safety CV',
      accent: 'emerald',
      targetWindowId: 'project-drowsiness',
    },
  },
  {
    id: 'proj-sanskriti',
    type: 'neonNode',
    position: { x: 860, y: 325 },
    data: {
      label: 'Sanskriti Setu',
      category: 'PROJECT',
      subtitle: 'Flask • Leaflet • Gemini • Weather',
      accent: 'purple',
      targetWindowId: 'project-sanskriti',
    },
  },

  // Bottom Row: Full-Stack / Cloud + Beyond Tech Interests
  {
    id: 'skill-fullstack',
    type: 'neonNode',
    position: { x: 230, y: 495 },
    data: {
      label: 'Full-Stack, Cloud & IoT',
      category: 'SKILLS',
      subtitle: 'React • FastAPI • Qiskit • Arduino',
      accent: 'purple',
      targetWindowId: 'skills',
    },
  },
  {
    id: 'int-impact',
    type: 'neonNode',
    position: { x: 470, y: 495 },
    data: {
      label: 'Safety & Public Health AI',
      category: 'INTERESTS',
      subtitle: 'Outbreak AI & Driver Safety',
      accent: 'emerald',
      targetWindowId: 'beyond-tech',
    },
  },
  {
    id: 'int-creative',
    type: 'neonNode',
    position: { x: 720, y: 495 },
    data: {
      label: 'Design, Writing & Heritage',
      category: 'INTERESTS',
      subtitle: 'Figma • Editorial • Cultural Tech',
      accent: 'pink',
      targetWindowId: 'beyond-tech',
    },
  },
];

// Connections linking Identity -> Skills/Experience -> All 5 Projects -> Interests
export const INITIAL_EDGES = [
  { id: 'e1', source: 'hub-paridhi', target: 'exp-davise', animated: true, style: { stroke: '#10b981', strokeWidth: 2 } },
  { id: 'e2', source: 'hub-paridhi', target: 'skill-ml-rag', animated: true, style: { stroke: '#00f5ff', strokeWidth: 2 } },
  { id: 'e3', source: 'hub-paridhi', target: 'skill-cv-dl', animated: true, style: { stroke: '#ec4899', strokeWidth: 2 } },
  { id: 'e4', source: 'hub-paridhi', target: 'exp-alphaz', animated: true, style: { stroke: '#a855f7', strokeWidth: 2 } },

  { id: 'e5', source: 'exp-davise', target: 'skill-ml-rag', style: { stroke: '#10b981', strokeWidth: 1.6 } },
  { id: 'e6', source: 'skill-ml-rag', target: 'proj-supplychain', animated: true, style: { stroke: '#00f5ff', strokeWidth: 2 } },
  { id: 'e7', source: 'skill-ml-rag', target: 'proj-aegis', animated: true, style: { stroke: '#00f5ff', strokeWidth: 1.8 } },
  { id: 'e8', source: 'skill-ml-rag', target: 'proj-sanskriti', style: { stroke: '#a855f7', strokeWidth: 1.5, strokeDasharray: '4 3' } },

  { id: 'e9', source: 'skill-cv-dl', target: 'proj-forensics', animated: true, style: { stroke: '#ec4899', strokeWidth: 2 } },
  { id: 'e10', source: 'skill-cv-dl', target: 'proj-drowsiness', animated: true, style: { stroke: '#10b981', strokeWidth: 1.8 } },

  { id: 'e11', source: 'proj-supplychain', target: 'skill-fullstack', style: { stroke: '#a855f7', strokeWidth: 1.6 } },
  { id: 'e12', source: 'proj-aegis', target: 'skill-fullstack', style: { stroke: '#38bdf8', strokeWidth: 1.5 } },
  { id: 'e13', source: 'proj-sanskriti', target: 'skill-fullstack', style: { stroke: '#a855f7', strokeWidth: 1.6 } },

  { id: 'e14', source: 'proj-drowsiness', target: 'int-impact', style: { stroke: '#10b981', strokeWidth: 1.6 } },
  { id: 'e15', source: 'exp-davise', target: 'int-impact', style: { stroke: '#10b981', strokeWidth: 1.4, strokeDasharray: '4 3' } },
  { id: 'e16', source: 'exp-alphaz', target: 'int-creative', style: { stroke: '#a855f7', strokeWidth: 1.6 } },
  { id: 'e17', source: 'proj-sanskriti', target: 'int-creative', style: { stroke: '#ec4899', strokeWidth: 1.6 } },
];
