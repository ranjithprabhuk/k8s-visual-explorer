import { useState, useEffect, useRef, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, X } from 'lucide-react';
import { useNavigationStore } from '@/store/useNavigationStore';
import { chapters } from '@/data/chapters';

interface SearchResult {
  type: 'chapter' | 'concept';
  label: string;
  sublabel?: string;
  path: string;
}

export function SearchOverlay() {
  const { searchOpen, setSearchOpen } = useNavigationStore();
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setSearchOpen(!searchOpen);
      }
      if (e.key === 'Escape' && searchOpen) {
        setSearchOpen(false);
      }
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [searchOpen, setSearchOpen]);

  useEffect(() => {
    if (searchOpen) {
      setQuery('');
      setTimeout(() => inputRef.current?.focus(), 50);
    }
  }, [searchOpen]);

  const results: SearchResult[] = useMemo(() => {
    if (!query.trim()) return [];
    const q = query.toLowerCase();
    return chapters
      .filter(
        (ch) =>
          ch.title.toLowerCase().includes(q) ||
          ch.subtitle.toLowerCase().includes(q) ||
          ch.description.toLowerCase().includes(q)
      )
      .map((ch) => ({
        type: 'chapter' as const,
        label: `Ch${ch.id}: ${ch.title}`,
        sublabel: ch.subtitle,
        path: `/chapter/${ch.id}`,
      }));
  }, [query]);

  const handleSelect = (result: SearchResult) => {
    navigate(result.path);
    setSearchOpen(false);
  };

  if (!searchOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-[15vh]">
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={() => setSearchOpen(false)}
      />
      <div className="relative w-full max-w-lg bg-harbor-surface border border-harbor-border rounded-xl shadow-2xl overflow-hidden">
        <div className="flex items-center gap-3 px-4 py-3 border-b border-harbor-border">
          <Search size={18} className="text-harbor-muted shrink-0" />
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search chapters, concepts..."
            className="flex-1 bg-transparent outline-none text-sm placeholder:text-harbor-muted"
          />
          <button
            onClick={() => setSearchOpen(false)}
            className="p-1 hover:bg-harbor-border rounded"
          >
            <X size={16} />
          </button>
        </div>
        {results.length > 0 && (
          <ul className="max-h-64 overflow-y-auto p-2">
            {results.map((r, i) => (
              <li key={i}>
                <button
                  onClick={() => handleSelect(r)}
                  className="w-full text-left px-3 py-2 rounded-lg hover:bg-harbor-border/50 transition-colors"
                >
                  <span className="text-sm">{r.label}</span>
                  {r.sublabel && (
                    <span className="text-xs text-harbor-muted ml-2">
                      {r.sublabel}
                    </span>
                  )}
                </button>
              </li>
            ))}
          </ul>
        )}
        {query.trim() && results.length === 0 && (
          <div className="p-6 text-center text-sm text-harbor-muted">
            No results found for &ldquo;{query}&rdquo;
          </div>
        )}
      </div>
    </div>
  );
}
