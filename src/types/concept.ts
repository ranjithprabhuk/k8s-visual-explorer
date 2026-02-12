export type Difficulty = 'beginner' | 'intermediate' | 'advanced';
export type AnimationType = 'sequence' | 'interactive' | 'simulation';

export interface Concept {
  id: string;
  name: string;
  chapter: number;
  category: string;
  metaphor: string;
  shortDescription: string;
  fullDescription: string;
  visualDescription: string;
  yamlExample?: string;
  relatedConcepts: string[];
  prerequisites: string[];
  difficulty: Difficulty;
  icon: string;
  color: string;
  animationType: AnimationType;
  sandboxActions?: string[];
}

export interface Chapter {
  id: number;
  slug: string;
  title: string;
  subtitle: string;
  description: string;
  color: string;
  icon: string;
  conceptIds: string[];
  scene: string;
  simulation?: string;
}

export interface BreadcrumbItem {
  label: string;
  path: string;
}
