import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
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

export default function WorldMapPage() {
  const navigate = useNavigate();
  const { completedConcepts } = useProgressStore();

  return (
    <div className="flex flex-col items-center gap-6 px-4">
      <div className="text-center">
        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-3xl font-bold text-k8s-blue mb-2"
        >
          Harbor City World Map
        </motion.h1>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="text-harbor-muted text-sm"
        >
          Click a zone to explore that chapter.
        </motion.p>
      </div>

      <div className="grid grid-cols-4 gap-3 max-w-[820px] w-full">
        {chapters.map((ch, index) => {
          const Icon = iconMap[ch.icon];
          const completed = ch.conceptIds.filter((c) =>
            completedConcepts.includes(c)
          ).length;
          const total = ch.conceptIds.length;
          const isFirst = ch.id === 1;
          const isLast = ch.id === 13;

          return (
            <motion.button
              key={ch.id}
              initial={{ opacity: 0, y: 20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ delay: index * 0.05, duration: 0.3 }}
              whileHover={{ scale: 1.04, y: -2 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => navigate(`/chapter/${ch.id}`)}
              className={`relative group rounded-xl border-2 p-4 text-left transition-shadow duration-200
                hover:shadow-lg hover:shadow-[var(--zone-color)]/20 cursor-pointer
                ${isLast ? 'col-span-2 col-start-2' : ''}`}
              style={{
                borderColor: `${ch.color}40`,
                background: `linear-gradient(135deg, ${ch.color}15 0%, ${ch.color}05 100%)`,
                ['--zone-color' as string]: ch.color,
              }}
            >
              {isFirst && (
                <span className="absolute -top-2 -right-2 px-2 py-0.5 text-[10px] font-bold bg-k8s-blue text-white rounded-full animate-pulse">
                  Start Here
                </span>
              )}

              <div className="flex items-start gap-3">
                <div
                  className="w-9 h-9 rounded-lg flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:scale-110"
                  style={{ backgroundColor: `${ch.color}25` }}
                >
                  {Icon && <Icon size={18} style={{ color: ch.color }} />}
                </div>

                <div className="min-w-0 flex-1">
                  <div className="text-[10px] font-semibold mb-0.5" style={{ color: ch.color }}>
                    Ch{ch.id}
                  </div>
                  <div className="text-sm font-semibold text-harbor-text truncate">
                    {ch.title}
                  </div>
                  <div className="text-[11px] text-harbor-muted truncate">
                    {ch.subtitle}
                  </div>
                </div>
              </div>

              {total > 0 && (
                <div className="mt-3">
                  <div className="flex justify-between text-[10px] text-harbor-muted mb-1">
                    <span>{completed}/{total} concepts</span>
                    {completed === total && total > 0 && (
                      <span style={{ color: ch.color }}>Complete</span>
                    )}
                  </div>
                  <div className="h-1 bg-harbor-border/50 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: total > 0 ? `${(completed / total) * 100}%` : '0%' }}
                      transition={{ delay: index * 0.05 + 0.3, duration: 0.5 }}
                      className="h-full rounded-full"
                      style={{ backgroundColor: ch.color }}
                    />
                  </div>
                </div>
              )}
            </motion.button>
          );
        })}
      </div>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8 }}
        className="text-xs text-harbor-muted"
      >
        13 chapters &middot; 100+ interactive concepts &middot; Hover for details, click to explore.
      </motion.p>
    </div>
  );
}
