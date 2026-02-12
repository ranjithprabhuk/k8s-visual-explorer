import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';

interface ProgressState {
  completedConcepts: string[];
  currentChapterId: number;
  currentConceptId: string | null;
}

interface ProgressActions {
  completeConcept: (id: string) => void;
  uncompleteConcept: (id: string) => void;
  setCurrentChapter: (id: number) => void;
  setCurrentConcept: (id: string | null) => void;
  resetProgress: () => void;
  isConceptCompleted: (id: string) => boolean;
  getChapterProgress: (conceptIds: string[]) => number;
  getOverallProgress: (totalConcepts: number) => number;
}

type ProgressStore = ProgressState & ProgressActions;

const initialState: ProgressState = {
  completedConcepts: [],
  currentChapterId: 1,
  currentConceptId: null,
};

export const useProgressStore = create<ProgressStore>()(
  persist(
    (set, get) => ({
      ...initialState,

      completeConcept: (id) =>
        set((state) => ({
          completedConcepts: state.completedConcepts.includes(id)
            ? state.completedConcepts
            : [...state.completedConcepts, id],
        })),

      uncompleteConcept: (id) =>
        set((state) => ({
          completedConcepts: state.completedConcepts.filter((c) => c !== id),
        })),

      setCurrentChapter: (id) => set({ currentChapterId: id }),
      setCurrentConcept: (id) => set({ currentConceptId: id }),
      resetProgress: () => set(initialState),

      isConceptCompleted: (id) => get().completedConcepts.includes(id),

      getChapterProgress: (conceptIds) => {
        const completed = get().completedConcepts;
        const chapterCompleted = conceptIds.filter((c) =>
          completed.includes(c)
        ).length;
        return conceptIds.length > 0
          ? Math.round((chapterCompleted / conceptIds.length) * 100)
          : 0;
      },

      getOverallProgress: (totalConcepts) => {
        const completed = get().completedConcepts.length;
        return totalConcepts > 0
          ? Math.round((completed / totalConcepts) * 100)
          : 0;
      },
    }),
    {
      name: 'k8s-explorer-progress',
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        completedConcepts: state.completedConcepts,
        currentChapterId: state.currentChapterId,
      }),
    }
  )
);
