
import { useEffect, useMemo, useState } from 'react';

import {
  ArrowRight,
  FileText,
  Hash,
  Kanban,
  Mic,
  Search,
  Sparkles,
  X,
} from 'lucide-react';

import { SEARCH_INDEX } from '../data/nexusData';

export const CommandPaletteModal = ({
  open,
  onClose,
  onNavigateSection,
  onOpenSignup,
}) => {
  const [query, setQuery] = useState('');

  useEffect(() => {
    if (!open) {
      setQuery('');
    }
  }, [open]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && open) {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [open, onClose]);

  const filteredItems = useMemo(() => {
    const q = query.trim().toLowerCase();

    if (!q) return SEARCH_INDEX;

    return SEARCH_INDEX.filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.meta.toLowerCase().includes(q)
    );
  }, [query]);

  if (!open) return null;

  const renderCategoryIcon = (category) => {
    switch (category) {
      case 'Docs':
        return <FileText className="w-4 h-4 text-primary shrink-0" />;

      case 'Chat':
        return <Hash className="w-4 h-4 text-secondary shrink-0" />;

      case 'Ticket':
        return <Kanban className="w-4 h-4 text-primary shrink-0" />;

      case 'PR':
        return <Sparkles className="w-4 h-4 text-primary shrink-0" />;

      case 'Meeting':
        return <Mic className="w-4 h-4 text-secondary shrink-0" />;

      default:
        return null;
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Workspace Command Palette"
      className="fixed inset-0 z-50 flex items-start justify-center pt-24 px-4 bg-black/70 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl rounded-2xl bg-surface-container border border-outline-variant/40 shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 px-4 py-3.5 border-b border-outline-variant/25 bg-surface-container-low">
          <Search className="w-4 h-4 text-primary shrink-0" />

          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search docs, sprint tickets, PRs, or jump to section..."
            autoFocus
            className="flex-1 bg-transparent text-sm text-on-surface placeholder:text-tertiary focus:outline-none"
          />

          <button
            type="button"
            aria-label="Close command palette"
            onClick={onClose}
            className="p-1 rounded text-tertiary hover:text-on-surface cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-2 max-h-80 overflow-y-auto">
          {filteredItems.length === 0 ? (
            <div className="py-8 px-4 text-center text-xs text-tertiary">
              No matching records found for &ldquo;{query}&rdquo;.
            </div>
          ) : (
            <div className="space-y-1">
              {filteredItems.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    onNavigateSection(item.sectionId);
                    onClose();
                  }}
                  className="w-full flex items-center justify-between gap-3 px-3 py-2.5 rounded-lg hover:bg-surface-container-high text-left transition-colors cursor-pointer"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    {renderCategoryIcon(item.category)}

                    <div className="min-w-0">
                      <div className="text-xs sm:text-sm font-medium text-on-surface truncate">
                        {item.title}
                      </div>

                      <div className="text-[11px] text-tertiary">
                        {item.meta}
                      </div>
                    </div>
                  </div>

                  <ArrowRight className="w-3.5 h-3.5 text-tertiary shrink-0" />
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="px-4 py-3 border-t border-outline-variant/25 bg-surface-container-lowest flex items-center justify-between text-xs text-tertiary">
          <span>Index latency: 0.4ms</span>

          <button
            type="button"
            onClick={() => {
              onClose();
              onOpenSignup('Pro Team');
            }}
            className="text-primary font-semibold hover:underline cursor-pointer"
          >
            Create Workspace
          </button>
        </div>
      </div>
    </div>
  );
};

export default CommandPaletteModal;
