import { create } from 'zustand';

type ViewType = 'worldmap' | 'chapter' | 'concept' | 'simulation';

interface NavigationState {
  sidebarOpen: boolean;
  searchOpen: boolean;
  currentView: ViewType;
}

interface NavigationActions {
  toggleSidebar: () => void;
  setSidebarOpen: (open: boolean) => void;
  toggleSearch: () => void;
  setSearchOpen: (open: boolean) => void;
  setCurrentView: (view: ViewType) => void;
}

type NavigationStore = NavigationState & NavigationActions;

export const useNavigationStore = create<NavigationStore>()((set) => ({
  sidebarOpen: true,
  searchOpen: false,
  currentView: 'worldmap',

  toggleSidebar: () => set((s) => ({ sidebarOpen: !s.sidebarOpen })),
  setSidebarOpen: (open) => set({ sidebarOpen: open }),
  toggleSearch: () => set((s) => ({ searchOpen: !s.searchOpen })),
  setSearchOpen: (open) => set({ searchOpen: open }),
  setCurrentView: (view) => set({ currentView: view }),
}));
