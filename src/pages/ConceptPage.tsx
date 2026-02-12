import { useParams, useNavigate } from 'react-router-dom';
import type { ComponentType } from 'react';
import { getConceptById } from '@/data/concepts';
import { chapters } from '@/data/chapters';
import { ConceptView } from '@/components/concept/ConceptView';
import { ch1Animations } from '@/chapters/ch1-core/animations';
import { ch2Animations } from '@/chapters/ch2-control-plane/animations';
import { ch3Animations } from '@/chapters/ch3-node/animations';
import { ch4Animations } from '@/chapters/ch4-workloads/animations';
import { ch5Animations } from '@/chapters/ch5-networking/animations';
import { ch6Animations } from '@/chapters/ch6-storage/animations';
import { ch7Animations } from '@/chapters/ch7-security/animations';
import { ch8Animations } from '@/chapters/ch8-scaling/animations';
import { ch9Animations } from '@/chapters/ch9-scheduling/animations';
import { ch10Animations } from '@/chapters/ch10-observability/animations';
import { ch11Animations } from '@/chapters/ch11-extensions/animations';
import { ch12Animations } from '@/chapters/ch12-ecosystem/animations';
import { ch13Animations } from '@/chapters/ch13-multicluster/animations';

const animationMap: Record<string, Record<string, ComponentType>> = {
  '1': ch1Animations,
  '2': ch2Animations,
  '3': ch3Animations,
  '4': ch4Animations,
  '5': ch5Animations,
  '6': ch6Animations,
  '7': ch7Animations,
  '8': ch8Animations,
  '9': ch9Animations,
  '10': ch10Animations,
  '11': ch11Animations,
  '12': ch12Animations,
  '13': ch13Animations,
};

export default function ConceptPage() {
  const { conceptId, chapterId } = useParams();
  const navigate = useNavigate();

  const concept = conceptId ? getConceptById(conceptId) : undefined;
  const chapter = chapters.find((c) => c.id === Number(chapterId));

  if (!concept || !chapter) {
    return (
      <div className="glass-panel p-6 text-center">
        <h2 className="text-lg font-bold text-state-failed mb-2">
          Concept not found
        </h2>
        <p className="text-harbor-muted text-sm">
          The concept &ldquo;{conceptId}&rdquo; doesn&rsquo;t exist yet.
        </p>
      </div>
    );
  }

  const conceptIds = chapter.conceptIds;
  const currentIndex = conceptIds.indexOf(concept.id);
  const previousId =
    currentIndex > 0 ? conceptIds[currentIndex - 1] : undefined;
  const nextId =
    currentIndex < conceptIds.length - 1
      ? conceptIds[currentIndex + 1]
      : undefined;
  const previousConcept = previousId ? getConceptById(previousId) : undefined;
  const nextConcept = nextId ? getConceptById(nextId) : undefined;

  const chapterAnims = chapterId ? animationMap[chapterId] : undefined;
  const AnimComponent = chapterAnims?.[concept.id];

  return (
    <ConceptView
      concept={concept}
      onPrevious={
        previousId
          ? () => navigate(`/chapter/${chapterId}/${previousId}`)
          : undefined
      }
      onNext={
        nextId
          ? () => navigate(`/chapter/${chapterId}/${nextId}`)
          : undefined
      }
      previousLabel={previousConcept?.name}
      nextLabel={nextConcept?.name}
      animationSlot={AnimComponent ? <AnimComponent /> : undefined}
    />
  );
}
