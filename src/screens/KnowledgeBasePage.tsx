import React, { useState } from 'react';
import { useHelpDesk } from '../context/HelpDeskContext';
import { KnowledgeCategory, KnowledgeArticle } from '../types';
import { 
  BookOpen, 
  Search, 
  ThumbsUp, 
  Clock, 
  ArrowRight, 
  Plus, 
  CheckCircle, 
  HelpCircle,
  X,
  Share2,
  Bookmark
} from 'lucide-react';

interface KnowledgeBasePageProps {
  initialArticleId?: string;
  onRaiseTicket: () => void;
}

export const KnowledgeBasePage: React.FC<KnowledgeBasePageProps> = ({
  initialArticleId,
  onRaiseTicket
}) => {
  const { articles, markArticleHelpful, currentUser, createArticle } = useHelpDesk();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [activeArticle, setActiveArticle] = useState<KnowledgeArticle | null>(() => {
    if (initialArticleId) {
      return articles.find(a => a.id === initialArticleId) || null;
    }
    return null;
  });

  const [hasVoted, setHasVoted] = useState<Record<string, boolean>>({});

  const categories: ('All' | KnowledgeCategory)[] = [
    'All',
    'IT Guides',
    'HR Policies',
    'Admin Guidelines',
    'Company Procedures'
  ];

  const filteredArticles = articles.filter(art => {
    if (selectedCategory !== 'All' && art.category !== selectedCategory) {
      return false;
    }
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const match = 
        art.title.toLowerCase().includes(q) ||
        (art.excerpt && art.excerpt.toLowerCase().includes(q)) ||
        art.content.toLowerCase().includes(q) ||
        art.tags.some(t => t.toLowerCase().includes(q));
      if (!match) return false;
    }
    return true;
  });

  const handleVoteHelpful = (artId: string) => {
    if (hasVoted[artId]) return;
    markArticleHelpful(artId);
    setHasVoted(prev => ({ ...prev, [artId]: true }));
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-150">
      
      {/* Hero Header with Search Bar */}
      <div className="relative rounded-2xl bg-gradient-to-r from-[#263238] via-[#1E262B] to-[#263238] p-6 sm:p-10 text-white shadow-lg overflow-hidden border border-slate-700/50">
        <div className="absolute inset-0 bg-architectural-grid opacity-20 pointer-events-none" />
        
        <div className="relative z-10 max-w-2xl mx-auto text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-orange-200 text-xs font-semibold backdrop-blur-xs">
            <BookOpen className="w-3.5 h-3.5 text-[#FF6B00]" />
            <span>Ingrain Studio Knowledge Centre</span>
          </div>

          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">
            How Can We Help You Today?
          </h1>

          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
            Search our curated guides on BIM models, software licenses, travel claims, plotter protocols, and HR policies before raising a ticket.
          </p>

          {/* Large Hero Search Input */}
          <div className="relative max-w-lg mx-auto pt-2">
            <Search className="w-4 h-4 text-slate-400 absolute left-4 top-5" />
            <input
              type="text"
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              placeholder="Search guides (e.g. Revit sync, Plotter paper, VPN setup, Per diem)..."
              className="w-full pl-11 pr-4 py-3 bg-white dark:bg-slate-900 text-slate-900 dark:text-white rounded-xl text-xs placeholder:text-slate-400 shadow-xl focus:outline-hidden focus:ring-2 focus:ring-[#FF6B00]"
            />
          </div>
        </div>
      </div>

      {/* Category Segmented Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 text-xs">
        {categories.map(cat => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-4 py-2 rounded-lg font-semibold transition-all whitespace-nowrap ${
              selectedCategory === cat
                ? 'bg-[#FF6B00] text-white shadow-xs'
                : 'bg-white dark:bg-[#1E262B] text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-800'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Grid of Articles */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filteredArticles.length === 0 ? (
          <div className="col-span-full bg-white dark:bg-[#1E262B] p-12 text-center rounded-xl border border-slate-200 dark:border-slate-800 space-y-3">
            <BookOpen className="w-8 h-8 text-slate-400 mx-auto" />
            <h3 className="text-sm font-bold text-slate-900 dark:text-white">
              No articles found
            </h3>
            <p className="text-xs text-slate-400 max-w-xs mx-auto">
              We couldn&apos;t find any articles matching your search criteria. You can raise a support ticket directly.
            </p>
            <button
              onClick={onRaiseTicket}
              className="px-4 py-2 bg-[#FF6B00] text-white text-xs font-semibold rounded-lg"
            >
              Raise a Support Request
            </button>
          </div>
        ) : (
          filteredArticles.map(art => (
            <div
              key={art.id}
              onClick={() => setActiveArticle(art)}
              className="bg-white dark:bg-[#1E262B] p-5 rounded-xl border border-slate-200 dark:border-slate-800 hover:border-[#FF6B00] dark:hover:border-[#FF6B00] cursor-pointer transition-all shadow-xs group flex flex-col justify-between"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between text-[11px]">
                  <span className="text-[#FF6B00] font-semibold">{art.category}</span>
                  <span className="font-mono text-slate-400 flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    <span>{art.readTimeMinutes}m read</span>
                  </span>
                </div>

                <h3 className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white group-hover:text-[#FF6B00] transition-colors line-clamp-2">
                  {art.title}
                </h3>

                <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-3 leading-relaxed">
                  {art.excerpt}
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-[11px] text-slate-400">
                <div className="flex items-center gap-1">
                  <ThumbsUp className="w-3.5 h-3.5 text-slate-400" />
                  <span className="font-mono tabular-nums">{art.helpfulCount} helpful</span>
                </div>
                <span className="text-[#FF6B00] font-semibold group-hover:translate-x-0.5 transition-transform flex items-center gap-1">
                  <span>Read Article</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </div>
          ))
        )}
      </div>

      {/* FREQUENTLY ASKED QUESTIONS SECTION */}
      <div className="bg-white dark:bg-[#1E262B] rounded-xl border border-slate-200 dark:border-slate-800 p-6 sm:p-8 space-y-4">
        <div className="flex items-center gap-2">
          <HelpCircle className="w-5 h-5 text-[#FF6B00]" />
          <h2 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider">
            Quick Studio FAQs
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
          <div className="p-4 rounded-lg bg-slate-50 dark:bg-slate-900/60 border border-slate-200/80 dark:border-slate-800 space-y-1">
            <h4 className="font-bold text-slate-900 dark:text-white">
              What is the standard SLA for IT workstation issues?
            </h4>
            <p className="text-slate-500 dark:text-slate-400 leading-relaxed text-[11px]">
              Critical hardware and CAD crashes are prioritized within 2 hours. Routine software installs and peripheral setups are resolved within 8 hours.
            </p>
          </div>

          <div className="p-4 rounded-lg bg-slate-50 dark:bg-slate-900/60 border border-slate-200/80 dark:border-slate-800 space-y-1">
            <h4 className="font-bold text-slate-900 dark:text-white">
              How do I get reimbursement for architectural site travel?
            </h4>
            <p className="text-slate-500 dark:text-slate-400 leading-relaxed text-[11px]">
              Raise a Finance Support ticket under &apos;Expense Claim&apos;, attach your itemized GST bills along with project director approval, and claims are cleared in Friday cycles.
            </p>
          </div>

          <div className="p-4 rounded-lg bg-slate-50 dark:bg-slate-900/60 border border-slate-200/80 dark:border-slate-800 space-y-1">
            <h4 className="font-bold text-slate-900 dark:text-white">
              Can I access central BIM models from home?
            </h4>
            <p className="text-slate-500 dark:text-slate-400 leading-relaxed text-[11px]">
              Yes. Connect to GlobalProtect VPN using your @ingrainarchitects.com credentials, approve 2FA push, and ensure your home network has at least 50 Mbps bandwidth.
            </p>
          </div>

          <div className="p-4 rounded-lg bg-slate-50 dark:bg-slate-900/60 border border-slate-200/80 dark:border-slate-800 space-y-1">
            <h4 className="font-bold text-slate-900 dark:text-white">
              Who coordinates large format blueprint plotting?
            </h4>
            <p className="text-slate-500 dark:text-slate-400 leading-relaxed text-[11px]">
              Admin Support manages plotter paper rolls and toner cartridges for Studio Wing A & B. Submit an Admin ticket at least 3 hours prior for batches over 10 sheets.
            </p>
          </div>
        </div>
      </div>

      {/* ARTICLE READER MODAL */}
      {activeArticle && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-in fade-in duration-150">
          <div className="relative w-full max-w-3xl bg-white dark:bg-[#1E262B] rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden flex flex-col max-h-[90vh]">
            
            {/* Modal Top Bar */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/50">
              <div className="flex items-center gap-2 text-xs">
                <span className="font-bold text-[#FF6B00]">{activeArticle.category}</span>
                <span className="text-slate-400">·</span>
                <span className="text-slate-500 font-mono text-[11px]">Updated {activeArticle.updatedAt}</span>
              </div>
              <button
                onClick={() => setActiveArticle(null)}
                className="p-1 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 rounded"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Content */}
            <div className="p-6 sm:p-8 overflow-y-auto space-y-6 text-slate-800 dark:text-slate-200 text-xs sm:text-sm">
              <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white leading-tight">
                {activeArticle.title}
              </h2>

              <p className="text-slate-500 dark:text-slate-400 text-xs italic border-l-2 border-[#FF6B00] pl-3 py-1">
                {activeArticle.excerpt}
              </p>

              <div className="space-y-4 whitespace-pre-wrap leading-relaxed text-xs sm:text-sm">
                {activeArticle.content}
              </div>

              {/* Tags */}
              <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex flex-wrap gap-1.5">
                {activeArticle.tags.map(tag => (
                  <span
                    key={tag}
                    className="px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-[11px] text-slate-600 dark:text-slate-300 font-mono"
                  >
                    #{tag}
                  </span>
                ))}
              </div>

              {/* Helpful feedback button */}
              <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 flex items-center justify-between">
                <div>
                  <span className="font-bold text-xs text-slate-900 dark:text-white">
                    Did this article resolve your problem?
                  </span>
                  <p className="text-[11px] text-slate-400">
                    {activeArticle.helpfulCount} employees found this helpful
                  </p>
                </div>

                <button
                  onClick={() => handleVoteHelpful(activeArticle.id)}
                  disabled={hasVoted[activeArticle.id]}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors ${
                    hasVoted[activeArticle.id]
                      ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
                      : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 hover:border-[#FF6B00]'
                  }`}
                >
                  <ThumbsUp className="w-3.5 h-3.5" />
                  <span>{hasVoted[activeArticle.id] ? 'Marked Helpful' : 'Yes, Helpful'}</span>
                </button>
              </div>

              {/* Still need help banner */}
              <div className="text-center pt-2 text-xs text-slate-500">
                <span>Still experiencing difficulties? </span>
                <button
                  onClick={() => {
                    setActiveArticle(null);
                    onRaiseTicket();
                  }}
                  className="font-bold text-[#FF6B00] hover:underline"
                >
                  Raise an official support ticket →
                </button>
              </div>
            </div>

          </div>
        </div>
      )}

    </div>
  );
};
