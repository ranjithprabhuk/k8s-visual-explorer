import { useParams, useNavigate } from 'react-router-dom';
import { getConceptById } from '@/data/concepts';
import { chapters } from '@/data/chapters';
import { ConceptView } from '@/components/concept/ConceptView';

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
    />
  );
}
