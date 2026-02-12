import type { Concept } from '@/types/concept';
import { ch1Concepts } from './ch1-core';
import { ch2Concepts } from './ch2-control-plane';
import { ch3Concepts } from './ch3-node';
import { ch4Concepts } from './ch4-workloads';
import { ch5Concepts } from './ch5-networking';
import { ch6Concepts } from './ch6-storage';
import { ch7Concepts } from './ch7-security';
import { ch8Concepts } from './ch8-scaling';
import { ch9Concepts } from './ch9-scheduling';
import { ch10Concepts } from './ch10-observability';
import { ch11Concepts } from './ch11-extensions';
import { ch12Concepts } from './ch12-ecosystem';
import { ch13Concepts } from './ch13-multicluster';

export const allConcepts: Concept[] = [
  ...ch1Concepts,
  ...ch2Concepts,
  ...ch3Concepts,
  ...ch4Concepts,
  ...ch5Concepts,
  ...ch6Concepts,
  ...ch7Concepts,
  ...ch8Concepts,
  ...ch9Concepts,
  ...ch10Concepts,
  ...ch11Concepts,
  ...ch12Concepts,
  ...ch13Concepts,
];

export function getConceptById(id: string): Concept | undefined {
  return allConcepts.find((c) => c.id === id);
}

export function getConceptsByChapter(chapterId: number): Concept[] {
  return allConcepts.filter((c) => c.chapter === chapterId);
}
