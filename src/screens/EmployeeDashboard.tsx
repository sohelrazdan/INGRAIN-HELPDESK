import React from 'react';
import { useHelpDesk } from '../context/HelpDeskContext';
import { 
  PlusCircle, 
  Search, 
  BookOpen, 
  ListFilter, 
  ArrowRight, 
  Clock, 
  CheckCircle2, 
  AlertCircle, 
  Laptop, 
  Users, 
  Building2, 
  Receipt, 
  FileText,
  Plane,
  Compass, 
  ChevronRight,
  ExternalLink
} from 'lucide-react';
import { DepartmentType } from '../types';

interface EmployeeDashboardProps {
  onNavigate: (tab: string, params?: { ticketId?: string; department?: DepartmentType; articleId?: string }) => void;
}

export const EmployeeDashboard: React.FC<EmployeeDashboardProps> = ({ onNavigate }) => {
  const { currentUser, tickets, articles, departments } = useHelpDesk();

  if (!currentUser) return null;

  // Employee-specific tickets
  const myTickets = tickets.filter(t => t.employeeId === currentUser.id);

  // Status metrics
  const openCount = myTickets.filter(t => ['New', 'Assigned', 'In Progress'].includes(t.status)).length;
  const pendingCount = myTickets.filter(t => t.status === 'Waiting for Employee').length;
  const resolvedCount = myTickets.filter(t => ['Resolved', 'Closed'].includes(t.status)).length;

  const departmentIcons: Record<string, React.ReactNode> = {
    'IT Support': <Laptop className="w-5 h-5 text-blue-500" />,
    'HR Support': <Users className="w-5 h-5 text-emerald-500" />,
    'Admin Support': <Building2 className="w-5 h-5 text-amber-500" />,
    'Finance Support': <Receipt className="w-5 h-5 text-purple-500" />,
    'Contracts': <FileText className="w-5 h-5 text-indigo-500" />,
    'Travel Desk': <Plane className="w-5 h-5 text-emerald-500" />
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-150">
      
      {/* Welcome Header */}
      <div className="relative rounded-2xl bg-gradient-to-r from-[#263238] via-[#1E262B] to-[#263238] text-white p-6 sm:p-8 overflow-hidden shadow-lg border border-slate-700/50">
        {/* Subtle geometric blueprint draft marks */}
        <div className="absolute inset-0 bg-architectural-grid opacity-20 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-1/3 bg-radial from-[#FF6B00]/15 to-transparent pointer-events-none" />

        <div className="relative z-10 max-w-3xl space-y-2">
          <div className="inline-flex items-center gap-2 text-xs font-semibold px-2.5 py-1 rounded-md bg-white/10 text-orange-200 backdrop-blur-xs">
            <span>Ingrain Employee Portal</span>
            <span>·</span>
            <span className="font-mono">{currentUser.employeeCode}</span>
          </div>

          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">
            Welcome to Ingrain HelpDesk
          </h1>

          <p className="text-slate-300 text-xs sm:text-sm leading-relaxed max-w-2xl">
            Hello, <strong className="text-white">{currentUser.name}</strong> ({currentUser.designation}). Need assistance with software licenses, site travel claims, hardware, or office facilities? Raise and track your requests below.
          </p>

          <div className="pt-3 flex flex-wrap items-center gap-3">
            <button
              onClick={() => onNavigate('raise-ticket')}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-bold text-white bg-[#FF6B00] hover:bg-[#e05e00] rounded-lg transition-all shadow-md active:scale-95"
            >
              <PlusCircle className="w-4 h-4" />
              <span>Raise Support Ticket</span>
            </button>
            <button
              onClick={() => onNavigate('knowledge-base')}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-white/10 hover:bg-white/20 rounded-lg transition-colors border border-white/15"
            >
              <BookOpen className="w-4 h-4 text-orange-300" />
              <span>Browse Knowledge Base</span>
            </button>
          </div>
        </div>
      </div>

      {/* METRIC CARDS: Open Tickets / Pending Tickets / Resolved Tickets */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        
        {/* Open Tickets */}
        <div 
          onClick={() => onNavigate('tickets')}
          className="bg-white dark:bg-[#1E262B] p-5 rounded-xl border border-slate-200 dark:border-slate-800 shadow-xs hover:border-[#FF6B00] dark:hover:border-[#FF6B00] cursor-pointer transition-all group"
        >
          <div className="flex items-center justify-between text-slate-500 dark:text-slate-400 mb-2">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
              Open Tickets
            </span>
            <div className="p-2 rounded-lg bg-blue-50 dark:bg-blue-950/40 text-blue-600 dark:text-blue-400">
              <Clock className="w-4 h-4" />
            </div>
          </div>
          <div className="flex items-baseline justify-between">
            <span className="text-3xl font-extrabold text-slate-900 dark:text-white font-mono tabular-nums">
              {openCount}
            </span>
            <span className="text-xs text-blue-600 dark:text-blue-400 font-medium group-hover:underline inline-flex items-center gap-1">
              <span>View active</span>
              <ArrowRight className="w-3 h-3" />
            </span>
          </div>
          <p className="text-[11px] text-slate-400 mt-2">
            Tickets currently being worked on by departments
          </p>
        </div>

        {/* Pending Tickets (Waiting for employee action) */}
        <div 
          onClick={() => onNavigate('tickets')}
          className="bg-white dark:bg-[#1E262B] p-5 rounded-xl border border-slate-200 dark:border-slate-800 shadow-xs hover:border-[#FF6B00] dark:hover:border-[#FF6B00] cursor-pointer transition-all group"
        >
          <div className="flex items-center justify-between text-slate-500 dark:text-slate-400 mb-2">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
              Pending Tickets
            </span>
            <div className="p-2 rounded-lg bg-amber-50 dark:bg-amber-950/40 text-amber-600 dark:text-amber-400">
              <AlertCircle className="w-4 h-4" />
            </div>
          </div>
          <div className="flex items-baseline justify-between">
            <span className="text-3xl font-extrabold text-slate-900 dark:text-white font-mono tabular-nums">
              {pendingCount}
            </span>
            <span className="text-xs text-amber-600 dark:text-amber-400 font-medium group-hover:underline inline-flex items-center gap-1">
              <span>Action required</span>
              <ArrowRight className="w-3 h-3" />
            </span>
          </div>
          <p className="text-[11px] text-slate-400 mt-2">
            Awaiting additional details or documents from you
          </p>
        </div>

        {/* Resolved Tickets */}
        <div 
          onClick={() => onNavigate('tickets')}
          className="bg-white dark:bg-[#1E262B] p-5 rounded-xl border border-slate-200 dark:border-slate-800 shadow-xs hover:border-[#FF6B00] dark:hover:border-[#FF6B00] cursor-pointer transition-all group"
        >
          <div className="flex items-center justify-between text-slate-500 dark:text-slate-400 mb-2">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
              Resolved Tickets
            </span>
            <div className="p-2 rounded-lg bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400">
              <CheckCircle2 className="w-4 h-4" />
            </div>
          </div>
          <div className="flex items-baseline justify-between">
            <span className="text-3xl font-extrabold text-slate-900 dark:text-white font-mono tabular-nums">
              {resolvedCount}
            </span>
            <span className="text-xs text-emerald-600 dark:text-emerald-400 font-medium group-hover:underline inline-flex items-center gap-1">
              <span>Completed</span>
              <ArrowRight className="w-3 h-3" />
            </span>
          </div>
          <p className="text-[11px] text-slate-400 mt-2">
            Successfully closed and documented requests
          </p>
        </div>
      </div>

      {/* QUICK ACTIONS ROW */}
      <div className="bg-white dark:bg-[#1E262B] rounded-xl p-5 border border-slate-200 dark:border-slate-800 shadow-xs">
        <div className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-4">
          Quick Actions
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <button
            onClick={() => onNavigate('raise-ticket')}
            className="flex flex-col items-center justify-center p-4 rounded-lg bg-slate-50 dark:bg-slate-900/60 hover:bg-orange-50/50 dark:hover:bg-orange-950/20 border border-slate-200/80 dark:border-slate-800 hover:border-[#FF6B00] transition-all text-center group"
          >
            <div className="p-2.5 rounded-full bg-[#FF6B00]/10 text-[#FF6B00] mb-2 group-hover:scale-110 transition-transform">
              <PlusCircle className="w-5 h-5" />
            </div>
            <span className="text-xs font-bold text-slate-900 dark:text-white">+ Raise Ticket</span>
            <span className="text-[11px] text-slate-400 mt-0.5">Submit new request</span>
          </button>

          <button
            onClick={() => onNavigate('tickets')}
            className="flex flex-col items-center justify-center p-4 rounded-lg bg-slate-50 dark:bg-slate-900/60 hover:bg-slate-100 dark:hover:bg-slate-800 border border-slate-200/80 dark:border-slate-800 hover:border-slate-400 transition-all text-center group"
          >
            <div className="p-2.5 rounded-full bg-blue-50 dark:bg-blue-950/40 text-blue-600 dark:text-blue-400 mb-2 group-hover:scale-110 transition-transform">
              <ListFilter className="w-5 h-5" />
            </div>
            <span className="text-xs font-bold text-slate-900 dark:text-white">Track Ticket</span>
            <span className="text-[11px] text-slate-400 mt-0.5">Check live progress</span>
          </button>

          <button
            onClick={() => onNavigate('knowledge-base')}
            className="flex flex-col items-center justify-center p-4 rounded-lg bg-slate-50 dark:bg-slate-900/60 hover:bg-slate-100 dark:hover:bg-slate-800 border border-slate-200/80 dark:border-slate-800 hover:border-slate-400 transition-all text-center group"
          >
            <div className="p-2.5 rounded-full bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400 mb-2 group-hover:scale-110 transition-transform">
              <BookOpen className="w-5 h-5" />
            </div>
            <span className="text-xs font-bold text-slate-900 dark:text-white">Knowledge Base</span>
            <span className="text-[11px] text-slate-400 mt-0.5">Guides & studio policies</span>
          </button>

          <button
            onClick={() => onNavigate('tickets')}
            className="flex flex-col items-center justify-center p-4 rounded-lg bg-slate-50 dark:bg-slate-900/60 hover:bg-slate-100 dark:hover:bg-slate-800 border border-slate-200/80 dark:border-slate-800 hover:border-slate-400 transition-all text-center group"
          >
            <div className="p-2.5 rounded-full bg-purple-50 dark:bg-purple-950/40 text-purple-600 dark:text-purple-400 mb-2 group-hover:scale-110 transition-transform">
              <Clock className="w-5 h-5" />
            </div>
            <span className="text-xs font-bold text-slate-900 dark:text-white">My Requests</span>
            <span className="text-[11px] text-slate-400 mt-0.5">History & receipts</span>
          </button>
        </div>
      </div>

      {/* DEPARTMENT SUPPORT PORTALS (Direct 1-click routing to raise a ticket) */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-bold text-[#263238] dark:text-white tracking-tight">
            Explore Support Departments
          </h2>
          <span className="text-[11px] text-slate-400">
            Select a department to raise targeted tickets
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-3">
          {departments.map(dept => (
            <div
              key={dept.name}
              onClick={() => onNavigate('raise-ticket', { department: dept.name })}
              className="bg-white dark:bg-[#1E262B] p-4 rounded-xl border border-slate-200 dark:border-slate-800 hover:border-[#FF6B00] dark:hover:border-[#FF6B00] cursor-pointer transition-all hover:shadow-xs group flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <div className="p-2 rounded-lg bg-slate-100 dark:bg-slate-800 group-hover:scale-110 transition-transform">
                    {departmentIcons[dept.name]}
                  </div>
                  <span className="text-[10px] font-mono text-slate-400 bg-slate-100 dark:bg-slate-800 px-1.5 py-0.5 rounded">
                    SLA: {dept.slaTargetHours}h
                  </span>
                </div>
                <h3 className="text-xs font-bold text-slate-900 dark:text-white group-hover:text-[#FF6B00] transition-colors">
                  {dept.name}
                </h3>
                <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1 line-clamp-2 leading-relaxed">
                  {dept.description}
                </p>
              </div>

              <div className="mt-3 pt-2 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between text-[11px] text-[#FF6B00] font-semibold">
                <span>Raise ticket</span>
                <ChevronRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* TWO COLUMN SECTION: Recent Requests + Suggested Knowledge Guides */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left 2 Cols: My Recent Tickets */}
        <div className="lg:col-span-2 bg-white dark:bg-[#1E262B] rounded-xl border border-slate-200 dark:border-slate-800 shadow-xs overflow-hidden">
          <div className="p-4 sm:p-5 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
            <div>
              <h3 className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider">
                My Recent Requests ({myTickets.length})
              </h3>
              <p className="text-[11px] text-slate-400">Live ticket lifecycle & department status</p>
            </div>
            <button
              onClick={() => onNavigate('tickets')}
              className="text-xs font-semibold text-[#FF6B00] hover:underline inline-flex items-center gap-1"
            >
              <span>View all</span>
              <ArrowRight className="w-3 h-3" />
            </button>
          </div>

          <div className="divide-y divide-slate-100 dark:divide-slate-800/60">
            {myTickets.length === 0 ? (
              <div className="p-8 text-center text-xs text-slate-400">
                You have not raised any support requests yet.
              </div>
            ) : (
              myTickets.slice(0, 4).map(ticket => (
                <div
                  key={ticket.id}
                  onClick={() => onNavigate('ticket-details', { ticketId: ticket.id })}
                  className="p-4 hover:bg-slate-50 dark:hover:bg-slate-800/40 cursor-pointer transition-colors group"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="space-y-1 truncate pr-2">
                      <div className="flex items-center gap-2">
                        <span className="font-mono font-bold text-xs text-[#FF6B00]">
                          {ticket.id}
                        </span>
                        <span className="text-slate-300 dark:text-slate-700">·</span>
                        <span className="text-xs text-slate-500 dark:text-slate-400">
                          {ticket.department}
                        </span>
                        <span className="text-slate-300 dark:text-slate-700">/</span>
                        <span className="text-xs text-slate-500 dark:text-slate-400">
                          {ticket.category}
                        </span>
                      </div>
                      <h4 className="text-xs font-semibold text-slate-900 dark:text-white group-hover:text-[#FF6B00] transition-colors truncate">
                        {ticket.subject}
                      </h4>
                      <p className="text-[11px] text-slate-500 dark:text-slate-400 line-clamp-1">
                        {ticket.description}
                      </p>
                    </div>

                    <div className="flex flex-col items-end gap-1.5 shrink-0">
                      <span className={`text-[10px] font-semibold px-2 py-0.5 rounded capitalize ${
                        ticket.status === 'Resolved' ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-300' :
                        ticket.status === 'In Progress' ? 'bg-blue-50 text-blue-700 dark:bg-blue-950/40 dark:text-blue-300' :
                        ticket.status === 'Waiting for Employee' ? 'bg-amber-50 text-amber-700 dark:bg-amber-950/40 dark:text-amber-300' :
                        ticket.status === 'Waiting for Vendor' ? 'bg-purple-50 text-purple-700 dark:bg-purple-950/40 dark:text-purple-300' :
                        ticket.status === 'On Hold' ? 'bg-orange-50 text-orange-700 dark:bg-orange-950/40 dark:text-orange-300' :
                        ticket.status === 'Reopened' ? 'bg-rose-50 text-rose-700 dark:bg-rose-950/40 dark:text-rose-300' :
                        ticket.status === 'New' ? 'bg-sky-50 text-sky-700 dark:bg-sky-950/40 dark:text-sky-300' :
                        ticket.status === 'Assigned' ? 'bg-indigo-50 text-indigo-700 dark:bg-indigo-950/40 dark:text-indigo-300' :
                        'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300'
                      }`}>
                        {ticket.status}
                      </span>
                      <span className="text-[10px] font-mono text-slate-400">
                        {new Date(ticket.createdAt).toLocaleDateString()}
                      </span>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Right 1 Col: Featured Knowledge Base Guides */}
        <div className="bg-white dark:bg-[#1E262B] rounded-xl border border-slate-200 dark:border-slate-800 shadow-xs p-5 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
            <div className="flex items-center gap-2">
              <BookOpen className="w-4 h-4 text-[#FF6B00]" />
              <h3 className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider">
                Recommended Guides
              </h3>
            </div>
            <button
              onClick={() => onNavigate('knowledge-base')}
              className="text-[11px] text-[#FF6B00] hover:underline font-semibold"
            >
              All Articles
            </button>
          </div>

          <div className="space-y-3">
            {articles.slice(0, 3).map(art => (
              <div
                key={art.id}
                onClick={() => onNavigate('knowledge-base', { articleId: art.id })}
                className="p-3 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800/50 cursor-pointer transition-colors border border-transparent hover:border-slate-200 dark:hover:border-slate-700 group"
              >
                <div className="text-[10px] font-semibold text-[#FF6B00] mb-0.5">
                  {art.category}
                </div>
                <h4 className="text-xs font-semibold text-slate-900 dark:text-white group-hover:text-[#FF6B00] transition-colors line-clamp-1">
                  {art.title}
                </h4>
                <p className="text-[11px] text-slate-500 dark:text-slate-400 line-clamp-2 mt-1">
                  {art.excerpt}
                </p>
                <div className="mt-2 flex items-center justify-between text-[10px] font-mono text-slate-400">
                  <span>{art.readTimeMinutes} min read</span>
                  <span>{art.helpfulCount} found helpful</span>
                </div>
              </div>
            ))}
          </div>

          <div className="pt-2 border-t border-slate-100 dark:border-slate-800 text-center">
            <p className="text-[11px] text-slate-400">
              Need custom studio software or hardware?
            </p>
            <button
              onClick={() => onNavigate('raise-ticket')}
              className="mt-1 text-xs font-semibold text-[#FF6B00] hover:underline"
            >
              Create a support request →
            </button>
          </div>
        </div>

      </div>

    </div>
  );
};
