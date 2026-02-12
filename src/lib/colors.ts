export const palette = {
  k8sBlue: '#326CE5',
  k8sLightBlue: '#7AB6F5',

  chapters: {
    1: '#3B82F6',
    2: '#8B5CF6',
    3: '#F59E0B',
    4: '#10B981',
    5: '#EC4899',
    6: '#F97316',
    7: '#EF4444',
    8: '#06B6D4',
    9: '#84CC16',
    10: '#A855F7',
    11: '#6366F1',
    12: '#14B8A6',
    13: '#D946EF',
  } as Record<number, string>,

  pod: '#10B981',
  node: '#F59E0B',
  service: '#EC4899',
  volume: '#F97316',
  namespace: '#8B5CF6',
  controlPlane: '#326CE5',

  running: '#10B981',
  pending: '#F59E0B',
  failed: '#EF4444',
  succeeded: '#3B82F6',
  terminating: '#9CA3AF',

  background: '#0F172A',
  surface: '#1E293B',
  text: '#F8FAFC',
  textMuted: '#94A3B8',
  border: '#334155',
};
