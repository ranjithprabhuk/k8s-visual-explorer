import { Link } from 'react-router-dom';

export default function NotFoundPage() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh]">
      <h1 className="text-6xl font-bold text-harbor-muted mb-4">404</h1>
      <p className="text-harbor-muted mb-6">
        This area of Harbor City hasn't been built yet.
      </p>
      <Link
        to="/"
        className="px-4 py-2 bg-k8s-blue text-white rounded-lg text-sm hover:bg-k8s-blue/90 transition-colors"
      >
        Return to World Map
      </Link>
    </div>
  );
}
