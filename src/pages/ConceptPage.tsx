import { useParams, Link } from 'react-router-dom';

export default function ConceptPage() {
  const { conceptId, chapterId } = useParams();

  return (
    <div className="glass-panel p-6">
      <h2 className="text-xl font-bold mb-2">Concept: {conceptId}</h2>
      <p className="text-harbor-muted text-sm mb-4">
        Concept detail view — will be implemented with animations and YAML
        examples.
      </p>
      <Link
        to={`/chapter/${chapterId}`}
        className="text-k8s-blue hover:underline text-sm"
      >
        Back to chapter
      </Link>
    </div>
  );
}
