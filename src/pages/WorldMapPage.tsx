import { Link } from 'react-router-dom';
import { chapters } from '@/data/chapters';

export default function WorldMapPage() {
  return (
    <div className="flex flex-col items-center gap-8">
      <div className="text-center">
        <h1 className="text-3xl font-bold text-k8s-blue mb-2">
          Harbor City World Map
        </h1>
        <p className="text-harbor-muted">
          Click a district to explore Kubernetes concepts.
        </p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 w-full max-w-4xl">
        {chapters.map((ch) => (
          <Link
            key={ch.id}
            to={`/chapter/${ch.id}`}
            className="glass-panel p-4 hover:border-harbor-muted transition-colors group"
          >
            <div className="flex items-center gap-3 mb-2">
              <span
                className="w-8 h-8 rounded-lg flex items-center justify-center text-sm font-bold text-white"
                style={{ backgroundColor: ch.color }}
              >
                {ch.id}
              </span>
              <div>
                <h3 className="font-semibold group-hover:text-white transition-colors">
                  {ch.title}
                </h3>
                <p className="text-xs text-harbor-muted">{ch.subtitle}</p>
              </div>
            </div>
            <p className="text-sm text-harbor-muted">{ch.description}</p>
            {ch.conceptIds.length > 0 && (
              <p className="text-xs text-harbor-muted mt-2">
                {ch.conceptIds.length} concepts
              </p>
            )}
          </Link>
        ))}
      </div>
    </div>
  );
}
