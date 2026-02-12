import { useParams, Outlet, Link } from 'react-router-dom';
import { chapters } from '@/data/chapters';

export default function ChapterPage() {
  const { chapterId } = useParams();
  const chapter = chapters.find((c) => c.id === Number(chapterId));

  if (!chapter) {
    return (
      <div className="p-8 text-center">
        <h2 className="text-xl font-bold text-state-failed mb-2">
          Chapter not found
        </h2>
        <Link to="/" className="text-k8s-blue hover:underline text-sm">
          Back to World Map
        </Link>
      </div>
    );
  }

  return (
    <div>
      <div className="mb-6">
        <div className="flex items-center gap-3 mb-1">
          <span
            className="w-8 h-8 rounded-lg flex items-center justify-center text-sm font-bold text-white"
            style={{ backgroundColor: chapter.color }}
          >
            {chapter.id}
          </span>
          <h1 className="text-2xl font-bold" style={{ color: chapter.color }}>
            {chapter.title}
          </h1>
        </div>
        <p className="text-harbor-muted text-sm ml-11">{chapter.subtitle}</p>
      </div>
      <Outlet />
    </div>
  );
}
