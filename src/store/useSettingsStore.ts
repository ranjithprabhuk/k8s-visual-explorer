import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';

type AnimationSpeed = 'slow' | 'normal' | 'fast';

interface SettingsState {
  soundEnabled: boolean;
  animationSpeed: AnimationSpeed;
  reducedMotion: boolean;
}

interface SettingsActions {
  toggleSound: () => void;
  setAnimationSpeed: (speed: AnimationSpeed) => void;
  toggleReducedMotion: () => void;
}

type SettingsStore = SettingsState & SettingsActions;

export const useSettingsStore = create<SettingsStore>()(
  persist(
    (set) => ({
      soundEnabled: false,
      animationSpeed: 'normal',
      reducedMotion: false,

      toggleSound: () => set((s) => ({ soundEnabled: !s.soundEnabled })),
      setAnimationSpeed: (speed) => set({ animationSpeed: speed }),
      toggleReducedMotion: () =>
        set((s) => ({ reducedMotion: !s.reducedMotion })),
    }),
    {
      name: 'k8s-explorer-settings',
      storage: createJSONStorage(() => localStorage),
    }
  )
);
