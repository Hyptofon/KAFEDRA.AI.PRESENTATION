export type SlideTheme =
  | 'hero'
  | 'chaos'
  | 'solution'
  | 'team'
  | 'capabilities'
  | 'blueprint'
  | 'pipeline'
  | 'instructions'
  | 'qa-lab'
  | 'split'
  | 'roadmap'
  | 'launch';

export type TransitionStyle =
  | 'fragment'
  | 'converge'
  | 'expand-team'
  | 'morph-capabilities'
  | 'unfold-blueprint'
  | 'zoom-kb'
  | 'feed-core'
  | 'shift-qa'
  | 'split-balance'
  | 'open-roadmap'
  | 'final-converge';

export interface SlideDefinition {
  id: number;
  numberLabel: string;
  title: string;
  subtitle: string;
  theme: SlideTheme;
  /** Number of internal presenter-controlled stages (0 .. totalStages - 1) */
  totalStages: number;
  stageLabels: string[];
  transitionToNext?: TransitionStyle;
}

export const SLIDES: readonly SlideDefinition[] = [
  {
    id: 1,
    numberLabel: '01',
    title: 'Kafedra.AI',
    subtitle: 'Your Academic AI Assistant',
    theme: 'hero',
    totalStages: 4,
    stageLabels: [
      'AI Core Activation',
      'Product Identity',
      'Ecosystem Connections',
      'Team Introduction',
    ],
    transitionToNext: 'fragment',
  },
  {
    id: 2,
    numberLabel: '02',
    title: 'The Problem',
    subtitle: 'Too many documents. Too little clarity.',
    theme: 'chaos',
    totalStages: 5,
    stageLabels: [
      'Ordinary Search',
      'Multiple Documents',
      'Information Fragmentation',
      'Repeated Questions',
      'Problem Realization',
    ],
    transitionToNext: 'converge',
  },
  {
    id: 3,
    numberLabel: '03',
    title: 'Our Solution',
    subtitle: 'One place for academic answers.',
    theme: 'solution',
    totalStages: 5,
    stageLabels: [
      'Centralization',
      'Document Organization',
      'Ask & Answer with Sources',
      'Target Audiences',
      'Unified Assistant',
    ],
    transitionToNext: 'expand-team',
  },
  {
    id: 4,
    numberLabel: '04',
    title: 'Meet Our Team',
    subtitle: 'One team. One intelligent assistant.',
    theme: 'team',
    totalStages: 4,
    stageLabels: [
      'Nazarii Voitiuk — Architecture & Backend',
      'Maksym Basok — Frontend Direction',
      'Andrii Vlasenko — QA & Documents',
      'Unified Collaboration',
    ],
    transitionToNext: 'morph-capabilities',
  },
  {
    id: 5,
    numberLabel: '05',
    title: 'Core Capabilities',
    subtitle: 'More than a simple chatbot.',
    theme: 'capabilities',
    totalStages: 7,
    stageLabels: [
      'Ask naturally',
      'Search real documents',
      'English & Ukrainian',
      'Answers with sources',
      'Context-aware conversations',
      'Document administration',
      'Connected Ecosystem',
    ],
    transitionToNext: 'unfold-blueprint',
  },
  {
    id: 6,
    numberLabel: '06',
    title: 'System Architecture',
    subtitle: 'A custom AI architecture.',
    theme: 'blueprint',
    totalStages: 7,
    stageLabels: [
      'Frontend Foundation',
      'Go Backend Construction',
      'PostgreSQL + pgvector',
      'Hybrid RAG Search',
      'OpenRouter AI Models',
      'Admin Panel & Ingestion',
      'Full Question Flow',
    ],
    transitionToNext: 'zoom-kb',
  },
  {
    id: 7,
    numberLabel: '07',
    title: 'Knowledge Base',
    subtitle: 'From files to searchable knowledge.',
    theme: 'pipeline',
    totalStages: 7,
    stageLabels: [
      'Document Collection',
      'Upload to System',
      'Text Extraction & OCR',
      'Structural Chunking',
      'Indexing into PostgreSQL',
      'Hybrid Search Retrieval',
      'Source Traceability',
    ],
    transitionToNext: 'feed-core',
  },
  {
    id: 8,
    numberLabel: '08',
    title: 'AI Instructions',
    subtitle: 'Good AI needs good instructions.',
    theme: 'instructions',
    totalStages: 4,
    stageLabels: [
      'Instruction Panel',
      'Activate Behavior Rules',
      'Grounded Answer Formation',
      'Missing Information Handling',
    ],
    transitionToNext: 'shift-qa',
  },
  {
    id: 9,
    numberLabel: '09',
    title: 'Testing and Reliability',
    subtitle: 'We tested more than the interface.',
    theme: 'qa-lab',
    totalStages: 6,
    stageLabels: [
      'Inspect Answer & Source',
      'Line-by-Line Verification',
      'Identify & Correct Gap',
      '18/18 Live API Scenarios',
      'Supported Scope & Timing',
      'Human Responsibility',
    ],
    transitionToNext: 'split-balance',
  },
  {
    id: 10,
    numberLabel: '10',
    title: 'Benefits and Risks',
    subtitle: 'Useful AI. Responsible use.',
    theme: 'split',
    totalStages: 6,
    stageLabels: [
      'Faster Information Access',
      'Less Repetitive Work',
      'Missing Data Handling',
      'Vague vs. Specific Prompts',
      'Human Source Verification',
      'Balanced Responsibility',
    ],
    transitionToNext: 'open-roadmap',
  },
  {
    id: 11,
    numberLabel: '11',
    title: 'Conclusion & Future Development',
    subtitle: 'One academic assistant. More possibilities.',
    theme: 'roadmap',
    totalStages: 5,
    stageLabels: [
      'Working Prototype Today',
      'Improve User Interface',
      'Expand Document Collection',
      'Admin & Department Expansion',
      'Wider Academic Network',
    ],
    transitionToNext: 'final-converge',
  },
  {
    id: 12,
    numberLabel: '12',
    title: "Let's See Kafedra.AI in Action",
    subtitle: 'Real questions. Real documents. Real answers.',
    theme: 'launch',
    totalStages: 4,
    stageLabels: [
      'System Convergence',
      'Final Core Activation',
      'Real Questions, Documents, Answers',
      'Live Demonstration Ready',
    ],
  },
] as const;

export const TOTAL_SLIDES = SLIDES.length;
