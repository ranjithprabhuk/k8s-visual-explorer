import type { Concept } from '@/types/concept';
import { ch1Concepts } from './ch1-core';

export const allConcepts: Concept[] = [...ch1Concepts];

export function getConceptById(id: string): Concept | undefined {
  return allConcepts.find((c) => c.id === id);
}

export function getConceptsByChapter(chapterId: number): Concept[] {
  return allConcepts.filter((c) => c.chapter === chapterId);
}
