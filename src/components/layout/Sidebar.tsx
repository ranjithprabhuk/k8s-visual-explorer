import { NavLink, useParams } from 'react-router-dom';
import { chapters } from '@/data/chapters';
import { useProgressStore } from '@/store/useProgressStore';
import {
  Globe,
  Building2,
  Anchor,
  Ship,
  Network,
  HardDrive,
  Shield,
  TrendingUp,
  CalendarCheck,
  Eye,
  Puzzle,
  Wrench,
  Globe2,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

const iconMap: Record<string, LucideIcon> = {
  Globe,
  Building2,
  Anchor,
  Ship,
  Network,
  HardDrive,
  Shield,
  TrendingUp,
  CalendarCheck,
  Eye,
  Puzzle,
  Wrench,
  Globe2,
};

export function Sidebar() {
  const { chapterId } = useParams();
  const { completedConcepts } = useProgressStore();

  return (
    <aside className="w-64 border-r border-harbor-border bg-harbor-surface/50 overflow-y-auto shrink-0">
      <nav className="p-4 space-y-1">
        {chapters.map((ch) => {
          const completed = ch.conceptIds.filter((c) =>
            completedConcepts.includes(c)
          ).length;
          const isActive = chapterId === String(ch.id);
          const Icon = iconMap[ch.icon];

          return (
            <NavLink
              key={ch.id}
              to={`/chapter/${ch.id}`}
              title={`${ch.title} — ${ch.subtitle}`}
              className={() =>
                `flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors ${
                  isActive
                    ? 'bg-harbor-border/50 text-harbor-text'
                    : 'text-harbor-muted hover:text-harbor-text hover:bg-harbor-border/30'
                }`
              }
            >
              <span
                className="w-6 h-6 rounded-md flex items-center justify-center shrink-0"
                style={{ backgroundColor: ch.color }}
              >
                {Icon ? (
                  <Icon size={14} className="text-white" />
                ) : (
                  <span className="text-xs font-bold text-white">{ch.id}</span>
                )}
              </span>
              <span className="truncate flex-1">{ch.subtitle}</span>
              {ch.conceptIds.length > 0 && (
                <span className="text-xs text-harbor-muted shrink-0">
                  {completed}/{ch.conceptIds.length}
                </span>
              )}
            </NavLink>
          );
        })}
      </nav>
    </aside>
  );
}
