import { Outlet } from 'react-router-dom';
import { TopNav } from './TopNav';
import { Sidebar } from './Sidebar';
import { SearchOverlay } from '@/components/ui/SearchOverlay';
import { useNavigationStore } from '@/store/useNavigationStore';

export function AppShell() {
  const sidebarOpen = useNavigationStore((s) => s.sidebarOpen);

  return (
    <div className="min-h-screen flex flex-col">
      <TopNav />
      <div className="flex flex-1 overflow-hidden">
        {sidebarOpen && <Sidebar />}
        <main className="flex-1 overflow-y-auto p-6">
          <Outlet />
        </main>
      </div>
      <SearchOverlay />
    </div>
  );
}
