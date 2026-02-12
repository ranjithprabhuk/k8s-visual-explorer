import { Link } from 'react-router-dom';
import { Menu, Search, Map } from 'lucide-react';
import { useNavigationStore } from '@/store/useNavigationStore';

export function TopNav() {
  const { toggleSidebar, toggleSearch } = useNavigationStore();

  return (
    <header className="h-14 border-b border-harbor-border bg-harbor-surface/80 backdrop-blur-md flex items-center px-4 gap-4 shrink-0">
      <button
        onClick={toggleSidebar}
        className="p-2 hover:bg-harbor-border/50 rounded-lg transition-colors"
        aria-label="Toggle sidebar"
      >
        <Menu size={20} />
      </button>
      <Link
        to="/"
        className="flex items-center gap-2 font-bold text-k8s-blue"
      >
        <Map size={20} />
        <span>K8s Harbor City</span>
      </Link>
      <div className="flex-1" />
      <button
        onClick={toggleSearch}
        className="flex items-center gap-2 px-3 py-1.5 text-sm text-harbor-muted bg-harbor-bg rounded-lg border border-harbor-border hover:border-harbor-muted transition-colors"
        aria-label="Search"
      >
        <Search size={16} />
        <span>Search...</span>
        <kbd className="ml-2 text-xs bg-harbor-border px-1.5 py-0.5 rounded">
          Ctrl+K
        </kbd>
      </button>
    </header>
  );
}
