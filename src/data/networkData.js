/**
 * networkData.js
 * --------------
 * Nodes and edges for the interactive React Flow Knowledge Network.
 * Each node maps to a `targetWindowId` so clicking a node opens the
 * EXACT same window as clicking the corresponding Desktop Icon or Folder item.
 */

export const INITIAL_NODES = [
  // Central Identity Node
  {
    id: 'hub-paridhi',
    type: 'neonNode',
    position: { x: 380, y: 20 },
    data: {
      label: 'Paridhi Gupta',
      category: 'CORE IDENTITY',
      subtitle: 'B.Tech CSE @ NIT Delhi',
      accent: 'cyan',
      targetWindowId: 'about',
    },
  },

  // Experience Nodes (Row 2 - Left & Right)
  {
    id: 'exp-davise',
    type: 'neonNode',
    position: { x: 90, y: 170 },
    data: {
      label: 'DAViSE Lab',
      category: 'EXPERIENCE',
      subtitle: 'Research Intern • Outbreak AI',
      accent: 'emerald',
      targetWindowId: 'experience',
    },
  },
  {
    id: 'exp-alphaz',
    type: 'neonNode',
    position: { x: 670, y: 170 },
    data: {
      label: 'AlphaZ Club',
      category: 'EXPERIENCE',
      subtitle: 'Deputy Gen Sec • Literary & Design',
      accent: 'purple',
      targetWindowId: 'experience',
    },
  },

  // Project Nodes (Row 3)
  {
    id: 'proj-aegis',
    type: 'neonNode',
    position: { x: 110, y: 340 },
    data: {
      label: 'Aegis AI',
      category: 'PROJECT',
      subtitle: '81% Acc • 0.86 ROC-AUC Churn ML',
      accent: 'cyan',
      targetWindowId: 'project-aegis',
    },
  },
  {
    id: 'proj-sanskriti',
    type: 'neonNode',
    position: { x: 650, y: 340 },
    data: {
      label: 'Sanskriti Setu',
      category: 'PROJECT',
      subtitle: '44 UNESCO Sites • Gemini + Maps',
      accent: 'purple',
      targetWindowId: 'project-sanskriti',
    },
  },

  // Skill Cluster Nodes (Center & Bottom)
  {
    id: 'skill-ml',
    type: 'neonNode',
    position: { x: 380, y: 210 },
    data: {
      label: 'ML & Data Science',
      category: 'SKILLS',
      subtitle: 'XGBoost • Prophet • Scikit-learn • TF',
      accent: 'pink',
      targetWindowId: 'skills',
    },
  },
  {
    id: 'skill-backend',
    type: 'neonNode',
    position: { x: 380, y: 390 },
    data: {
      label: 'Web, APIs & SQL',
      category: 'SKILLS',
      subtitle: 'Flask • JS • MySQL • PostgreSQL',
      accent: 'cyan',
      targetWindowId: 'skills',
    },
  },

  // Beyond Tech / Interests Nodes (Bottom Row)
  {
    id: 'int-health',
    type: 'neonNode',
    position: { x: 110, y: 510 },
    data: {
      label: 'Public Health AI',
      category: 'INTERESTS',
      subtitle: 'Social Impact & Patent Research',
      accent: 'emerald',
      targetWindowId: 'beyond-tech',
    },
  },
  {
    id: 'int-creative',
    type: 'neonNode',
    position: { x: 650, y: 510 },
    data: {
      label: 'Design & Heritage',
      category: 'INTERESTS',
      subtitle: 'Figma • Literary • Cultural Tech',
      accent: 'pink',
      targetWindowId: 'beyond-tech',
    },
  },
];

// Connections showing how Experience, Skills, Projects, and Interests relate
export const INITIAL_EDGES = [
  { id: 'e1', source: 'hub-paridhi', target: 'exp-davise', animated: true, style: { stroke: '#10b981', strokeWidth: 2 } },
  { id: 'e2', source: 'hub-paridhi', target: 'exp-alphaz', animated: true, style: { stroke: '#a855f7', strokeWidth: 2 } },
  { id: 'e3', source: 'hub-paridhi', target: 'skill-ml', animated: true, style: { stroke: '#00f5ff', strokeWidth: 2 } },

  { id: 'e4', source: 'exp-davise', target: 'skill-ml', style: { stroke: '#10b981', strokeWidth: 1.8 } },
  { id: 'e5', source: 'exp-davise', target: 'proj-aegis', label: 'XGBoost', style: { stroke: '#00f5ff', strokeWidth: 1.8 }, labelStyle: { fill: '#94a3b8', fontSize: 11 } },

  { id: 'e6', source: 'skill-ml', target: 'proj-aegis', animated: true, style: { stroke: '#ec4899', strokeWidth: 2 } },
  { id: 'e7', source: 'skill-backend', target: 'proj-aegis', style: { stroke: '#00f5ff', strokeWidth: 1.8 } },
  { id: 'e8', source: 'skill-backend', target: 'proj-sanskriti', animated: true, style: { stroke: '#a855f7', strokeWidth: 2 } },

  { id: 'e9', source: 'exp-alphaz', target: 'int-creative', style: { stroke: '#a855f7', strokeWidth: 1.8 } },
  { id: 'e10', source: 'proj-sanskriti', target: 'int-creative', style: { stroke: '#ec4899', strokeWidth: 1.8 } },
  { id: 'e11', source: 'exp-davise', target: 'int-health', style: { stroke: '#10b981', strokeWidth: 1.8 } },
  { id: 'e12', source: 'proj-aegis', target: 'int-health', style: { stroke: '#00f5ff', strokeWidth: 1.5, strokeDasharray: '5 4' } },
];
