import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { getConceptsByChapter } from '@/data/concepts';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { useProgressStore } from '@/store/useProgressStore';
import { staggerContainer, fadeInUp } from '@/lib/animations';

export default function Ch2Overview() {
  const concepts = getConceptsByChapter(2);
  const { isConceptCompleted } = useProgressStore();
  const completedCount = concepts.filter((c) =>
    isConceptCompleted(c.id)
  ).length;

  return (
    <div>
      <div className="mb-6">
        <div className="flex items-center justify-between mb-2">
          <p className="text-sm text-harbor-muted">
            {completedCount} of {concepts.length} concepts completed
          </p>
        </div>
        <ProgressBar
          value={(completedCount / concepts.length) * 100}
          color="#8B5CF6"
          size="md"
          showLabel
        />
      </div>

      <motion.div
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
        className="grid grid-cols-1 md:grid-cols-2 gap-4"
      >
        {concepts.map((concept) => (
          <motion.div key={concept.id} variants={fadeInUp}>
            <Link to={concept.id}>
              <Card hoverable accentColor={concept.color}>
                <div className="flex items-start justify-between">
                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold text-harbor-text">
                      {concept.name}
                    </h3>
                    <p className="text-xs text-harbor-muted mt-0.5 italic">
                      {concept.metaphor}
                    </p>
                    <p className="text-sm text-harbor-muted mt-2 line-clamp-2">
                      {concept.shortDescription}
                    </p>
                  </div>
                  <Badge
                    variant={
                      isConceptCompleted(concept.id) ? 'success' : 'default'
                    }
                    className="ml-3 shrink-0"
                  >
                    {isConceptCompleted(concept.id)
                      ? 'Done'
                      : concept.difficulty}
                  </Badge>
                </div>
              </Card>
            </Link>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}
