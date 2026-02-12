import { useNavigate } from 'react-router-dom';
import { SceneContainer } from '@/scenes/shared/SceneContainer';
import { WorldMapScene } from '@/scenes/WorldMapScene';

export default function WorldMapPage() {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col items-center gap-6">
      <div className="text-center">
        <h1 className="text-3xl font-bold text-k8s-blue mb-2">
          Harbor City World Map
        </h1>
        <p className="text-harbor-muted text-sm">
          Click a zone to explore that chapter.
        </p>
      </div>

      <div className="rounded-xl overflow-hidden border border-harbor-border">
        <SceneContainer>
          <WorldMapScene
            width={820}
            height={480}
            onZoneClick={(chapterId) => navigate(`/chapter/${chapterId}`)}
          />
        </SceneContainer>
      </div>

      <p className="text-xs text-harbor-muted">
        Hover over zones for highlights. Click to navigate.
      </p>
    </div>
  );
}
