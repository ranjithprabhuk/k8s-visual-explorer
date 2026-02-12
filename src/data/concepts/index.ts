import type { Concept } from '@/types/concept';
import { ch1Concepts } from './ch1-core';
import { ch2Concepts } from './ch2-control-plane';
import { ch3Concepts } from './ch3-node';
import { ch4Concepts } from './ch4-workloads';
import { ch5Concepts } from './ch5-networking';
import { ch6Concepts } from './ch6-storage';
import { ch7Concepts } from './ch7-security';

export const allConcepts: Concept[] = [
  ...ch1Concepts,
  ...ch2Concepts,
  ...ch3Concepts,
  ...ch4Concepts,
  ...ch5Concepts,
  ...ch6Concepts,
  ...ch7Concepts,
];

export function getConceptById(id: string): Concept | undefined {
  return allConcepts.find((c) => c.id === id);
}

export function getConceptsByChapter(chapterId: number): Concept[] {
  return allConcepts.filter((c) => c.chapter === chapterId);
}
