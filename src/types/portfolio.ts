export type ProjectVisualKind =
  | 'merchantops'
  | 'smartattend'
  | 'sunzara'
  | 'swarmmesh'
  | 'logicommerce';

export interface ArchitectureLayer {
  step: string;
  title: string;
  detail: string;
}

export interface ProjectCaseStudy {
  id: string;
  slug: string;
  number: string;
  title: string;
  subtitle: string;
  category: string;
  year: string;
  summary: string;
  technologies: string[];
  visualKind: ProjectVisualKind;
  repoUrl: string;
  repoName: string;
  liveDemoUrl?: string;
  architectureImageUrl?: string;
  architectureImageAlt?: string;
  logoUrl?: string;
  overview: string;
  problemStatement: string;
  proposedSolution: string;
  architectureSummary: string;
  architectureLayers: ArchitectureLayer[];
  implementationDetails: string[];
  challengesAndLearnings: string[];
  visualNotes: {
    primaryLabel: string;
    secondaryLabel: string;
    specs: { label: string; value: string }[];
  };
}

export interface ExpertiseCategory {
  index: string;
  title: string;
  items: string[];
}

export interface TimelineEntry {
  id: string;
  type: 'EDUCATION' | 'EXPERIENCE' | 'EVENT ORGANIZATION';
  period: string;
  title: string;
  organization: string;
  location: string;
  description: string;
  highlights: string[];
}

export interface AchievementItem {
  id: string;
  index: string;
  event: string;
  distinction: string;
  location: string;
  year: string;
}

export interface SocialLinkItem {
  label: string;
  handle: string;
  href: string;
  prominence: 'primary' | 'technical' | 'discreet';
}
