import React, { useState, useEffect, useRef } from 'react';
import { useHelpDesk } from '../context/HelpDeskContext';
import { Search, X, Ticket as TicketIcon, BookOpen, ArrowRight, CornerDownLeft } from 'lucide-react';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectTicket: (ticketId: string) => void;
  onSelectArticle: (articleId: string) => void;
}

export const SearchModal: React.FC<SearchModalProps> = ({
  isOpen,
  onClose,
  onSelectTicket,
  onSelectArticle
}) => {
  const { tickets, articles } = useHelpDesk();
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 50);
    } else {
      setQuery('');
    }
  }, [isOpen]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        if (isOpen) onClose();
        else {
          // Trigger open if parent listens
        }
      }
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const cleanQuery = query.toLowerCase().trim();

  const matchingTickets = cleanQuery
    ? tickets.filter(t => 
        t.id.toLowerCase().includes(cleanQuery) ||
        t.subject.toLowerCase().includes(cleanQuery) ||
        t.department.toLowerCase().includes(cleanQuery) ||
        t.category.toLowerCase().includes(cleanQuery) ||
        t.employeeName.toLowerCase().includes(cleanQuery)
      )
    : [];

  const matchingArticles = cleanQuery
    ? articles.filter(a =>
        a.title.toLowerCase().includes(cleanQuery) ||
        (a.excerpt && a.excerpt.toLowerCase().includes(cleanQuery)) ||
        a.category.toLowerCase().includes(cleanQuery) ||
        a.tags.some(tag => tag.toLowerCase().includes(cleanQuery))
      )
    : [];

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-20 px-4 bg-slate-900/60 backdrop-blur-xs animate-in fade-in duration-100">
      <div className="relative w-full max-w-2xl bg-white dark:bg-[#1E262B] rounded-xl shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden flex flex-col max-h-[75vh]">
        {/* Search Input Bar */}
        <div className="flex items-center px-4 py-3.5 border-b border-slate-200 dark:border-slate-800">
          <Search className="w-5 h-5 text-slate-400 mr-3 shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={e => setQuery(e.target.value)}
            placeholder="Search by ticket ID (ING-2026-...), subject, category, or knowledge base..."
            className="w-full bg-transparent text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-hidden"
          />
          {query && (
            <button
              onClick={() => setQuery('')}
              className="p-1 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 mr-1"
            >
              <X className="w-4 h-4" />
            </button>
          )}
          <button
            onClick={onClose}
            className="px-2 py-1 text-[11px] font-mono font-medium text-slate-500 bg-slate-100 dark:bg-slate-800 rounded hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
          >
            ESC
          </button>
        </div>

        {/* Results view */}
        <div className="overflow-y-auto p-4 space-y-4">
          {!cleanQuery ? (
            <div className="py-8 text-center text-xs text-slate-400 space-y-2">
              <p>Type to search across tickets, employee requests, and studio guides.</p>
              <div className="flex justify-center gap-2 pt-2">
                <span className="px-2 py-1 bg-slate-100 dark:bg-slate-800 rounded font-mono text-[11px]">Revit</span>
                <span className="px-2 py-1 bg-slate-100 dark:bg-slate-800 rounded font-mono text-[11px]">Plotter</span>
                <span className="px-2 py-1 bg-slate-100 dark:bg-slate-800 rounded font-mono text-[11px]">VPN Access</span>
                <span className="px-2 py-1 bg-slate-100 dark:bg-slate-800 rounded font-mono text-[11px]">Leave Request</span>
              </div>
            </div>
          ) : matchingTickets.length === 0 && matchingArticles.length === 0 ? (
            <div className="py-8 text-center text-xs text-slate-400">
              No tickets or articles found matching &quot;{query}&quot;.
            </div>
          ) : (
            <>
              {matchingTickets.length > 0 && (
                <div>
                  <div className="text-[11px] font-bold text-slate-400 uppercase tracking-wider px-2 mb-2 flex items-center gap-1.5">
                    <TicketIcon className="w-3.5 h-3.5 text-[#FF6B00]" />
                    <span>Tickets ({matchingTickets.length})</span>
                  </div>
                  <div className="space-y-1">
                    {matchingTickets.map(t => (
                      <div
                        key={t.id}
                        onClick={() => {
                          onSelectTicket(t.id);
                          onClose();
                        }}
                        className="group flex items-center justify-between p-2.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800/70 cursor-pointer transition-colors"
                      >
                        <div className="pr-3 truncate">
                          <div className="flex items-center gap-2 text-xs">
                            <span className="font-mono font-semibold text-[#FF6B00]">{t.id}</span>
                            <span className="text-slate-400">·</span>
                            <span className="text-slate-600 dark:text-slate-300 font-medium truncate">{t.subject}</span>
                          </div>
                          <div className="flex items-center gap-2 text-[11px] text-slate-400 mt-0.5">
                            <span>{t.department}</span>
                            <span>/</span>
                            <span>{t.category}</span>
                            <span>·</span>
                            <span>Requester: {t.employeeName}</span>
                          </div>
                        </div>
                        <div className="flex items-center gap-2 shrink-0">
                          <span className={`text-[10px] font-semibold px-2 py-0.5 rounded ${
                            t.status === 'Resolved' ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-300' :
                            t.status === 'In Progress' ? 'bg-blue-50 text-blue-700 dark:bg-blue-950/40 dark:text-blue-300' :
                            'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300'
                          }`}>
                            {t.status}
                          </span>
                          <ArrowRight className="w-3.5 h-3.5 text-slate-300 group-hover:text-slate-600 dark:group-hover:text-slate-200" />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {matchingArticles.length > 0 && (
                <div className="pt-2">
                  <div className="text-[11px] font-bold text-slate-400 uppercase tracking-wider px-2 mb-2 flex items-center gap-1.5">
                    <BookOpen className="w-3.5 h-3.5 text-blue-500" />
                    <span>Knowledge Base Articles ({matchingArticles.length})</span>
                  </div>
                  <div className="space-y-1">
                    {matchingArticles.map(a => (
                      <div
                        key={a.id}
                        onClick={() => {
                          onSelectArticle(a.id);
                          onClose();
                        }}
                        className="group flex items-center justify-between p-2.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800/70 cursor-pointer transition-colors"
                      >
                        <div className="pr-3 truncate">
                          <div className="text-xs font-semibold text-slate-900 dark:text-white truncate">
                            {a.title}
                          </div>
                          <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5 line-clamp-1">
                            {a.excerpt}
                          </div>
                        </div>
                        <div className="flex items-center gap-2 shrink-0 text-slate-400">
                          <span className="text-[10px] font-mono">{a.readTimeMinutes} min read</span>
                          <ArrowRight className="w-3.5 h-3.5 text-slate-300 group-hover:text-slate-600 dark:group-hover:text-slate-200" />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </>
          )}
        </div>

        {/* Footer info */}
        <div className="px-4 py-2.5 bg-slate-50 dark:bg-slate-900/60 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between text-[11px] text-slate-400">
          <span>Search automatically scans all open and historic requests</span>
          <div className="flex items-center gap-1">
            <span>Select with</span>
            <CornerDownLeft className="w-3 h-3" />
          </div>
        </div>
      </div>
    </div>
  );
};
