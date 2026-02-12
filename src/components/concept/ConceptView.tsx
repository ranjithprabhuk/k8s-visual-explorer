import { motion } from 'motion/react';
import type { ReactNode } from 'react';
import type { Concept } from '@/types/concept';
import { CodeBlock } from '@/components/ui/CodeBlock';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { useProgressStore } from '@/store/useProgressStore';
import { fadeInUp, staggerContainer } from '@/lib/animations';
import { Check, ChevronLeft, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';

interface ConceptViewProps {
  concept: Concept;
  onPrevious?: () => void;
  onNext?: () => void;
  previousLabel?: string;
  nextLabel?: string;
  animationSlot?: ReactNode;
}

const difficultyVariant = {
  beginner: 'success' as const,
  intermediate: 'warning' as const,
  advanced: 'error' as const,
};

export function ConceptView({
  concept,
  onPrevious,
  onNext,
  previousLabel,
  nextLabel,
  animationSlot,
}: ConceptViewProps) {
  const { completeConcept, isConceptCompleted } = useProgressStore();
  const completed = isConceptCompleted(concept.id);

  return (
    <motion.div
      variants={staggerContainer}
      initial="hidden"
      animate="visible"
      className="grid grid-cols-1 lg:grid-cols-2 gap-6"
    >
      {/* Left: Animation / Visual */}
      <motion.div
        variants={fadeInUp}
        className="glass-panel p-6 min-h-[400px] flex flex-col"
      >
        <div className="flex items-center gap-3 mb-4">
          <span
            className="text-2xl font-bold"
            style={{ color: concept.color }}
          >
            {concept.name}
          </span>
          <Badge variant={difficultyVariant[concept.difficulty]}>
            {concept.difficulty}
          </Badge>
          {completed && (
            <Badge variant="success">
              <Check size={10} className="mr-1" />
              Done
            </Badge>
          )}
        </div>
        <p className="text-sm text-harbor-muted italic mb-4">
          City Metaphor: <strong>{concept.metaphor}</strong>
        </p>
        <div className="flex-1 flex items-center justify-center bg-harbor-bg/50 rounded-xl border border-harbor-border overflow-hidden">
          {animationSlot ?? (
            <div className="text-center p-8">
              <p className="text-harbor-muted text-sm">
                {concept.visualDescription}
              </p>
            </div>
          )}
        </div>
      </motion.div>

      {/* Right: Explanation + Code */}
      <motion.div variants={fadeInUp} className="space-y-4">
        <div className="glass-panel p-6">
          <h3 className="text-lg font-semibold mb-3">
            What is a {concept.name}?
          </h3>
          <p className="text-sm text-harbor-text/90 leading-relaxed mb-4">
            {concept.shortDescription}
          </p>
          <div className="text-sm text-harbor-muted leading-relaxed whitespace-pre-line">
            {concept.fullDescription}
          </div>
        </div>

        {concept.yamlExample && (
          <CodeBlock
            code={concept.yamlExample}
            language="yaml"
            title={`${concept.name} Manifest`}
          />
        )}

        {/* Related concepts */}
        {concept.relatedConcepts.length > 0 && (
          <div className="glass-panel p-4">
            <h4 className="text-xs font-semibold text-harbor-muted mb-2 uppercase tracking-wide">
              Related Concepts
            </h4>
            <div className="flex flex-wrap gap-2">
              {concept.relatedConcepts.map((id) => (
                <Link
                  key={id}
                  to={`/chapter/${concept.chapter}/${id}`}
                  className="text-xs px-2 py-1 rounded-md bg-harbor-border/50 text-harbor-text hover:bg-harbor-border transition-colors"
                >
                  {id}
                </Link>
              ))}
            </div>
          </div>
        )}

        {/* Navigation + Mark Complete */}
        <div className="flex items-center justify-between pt-2">
          <div className="flex gap-2">
            {onPrevious && (
              <Button variant="ghost" size="sm" onClick={onPrevious}>
                <ChevronLeft size={16} />
                {previousLabel ?? 'Previous'}
              </Button>
            )}
            {onNext && (
              <Button variant="ghost" size="sm" onClick={onNext}>
                {nextLabel ?? 'Next'}
                <ChevronRight size={16} />
              </Button>
            )}
          </div>
          <Button
            variant={completed ? 'secondary' : 'primary'}
            size="sm"
            onClick={() => completeConcept(concept.id)}
            disabled={completed}
          >
            <Check size={16} />
            {completed ? 'Completed' : 'Mark Complete'}
          </Button>
        </div>
      </motion.div>
    </motion.div>
  );
}
