import React from 'react';
import { useHelpDesk } from '../context/HelpDeskContext';
import { Mail, X, ExternalLink, ShieldCheck, Clock, UserCheck } from 'lucide-react';

export const EmailSimulationModal: React.FC<{
  onNavigateToTicket?: (ticketId: string) => void;
}> = ({ onNavigateToTicket }) => {
  const { activeEmailModal, setActiveEmailModal, currentUser, tickets } = useHelpDesk();

  if (!activeEmailModal || !currentUser) return null;

  const associatedTicket = activeEmailModal.ticketId 
    ? tickets.find(t => t.id === activeEmailModal.ticketId) 
    : undefined;

  const handleOpenTicket = () => {
    if (activeEmailModal.ticketId && onNavigateToTicket) {
      onNavigateToTicket(activeEmailModal.ticketId);
    }
    setActiveEmailModal(null);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-in fade-in duration-150">
      <div className="relative w-full max-w-2xl bg-white dark:bg-[#1E262B] rounded-xl shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden flex flex-col max-h-[90vh]">
        {/* Email Client Header bar */}
        <div className="flex items-center justify-between px-5 py-3.5 bg-slate-100 dark:bg-slate-900/80 border-b border-slate-200 dark:border-slate-800">
          <div className="flex items-center gap-2 text-xs font-medium text-slate-600 dark:text-slate-300">
            <Mail className="w-4 h-4 text-[#FF6B00]" />
            <span>Corporate Mail Notification Preview</span>
            <span className="text-slate-400">·</span>
            <span className="text-slate-500 font-mono text-[11px]">SMTP Service (Simulated)</span>
          </div>
          <button 
            onClick={() => setActiveEmailModal(null)}
            className="p-1 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 rounded transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Email Meta Info */}
        <div className="px-6 py-4 border-b border-slate-100 dark:border-slate-800/60 bg-slate-50/50 dark:bg-slate-900/30 text-xs space-y-2">
          <div className="flex items-baseline justify-between">
            <span className="text-slate-500 font-medium">From:</span>
            <span className="font-mono text-slate-800 dark:text-slate-200 text-right">
              Ingrain HelpDesk &lt;helpdesk@ingrainarchitects.com&gt;
            </span>
          </div>
          <div className="flex items-baseline justify-between">
            <span className="text-slate-500 font-medium">To:</span>
            <span className="font-mono text-slate-800 dark:text-slate-200 text-right">
              {currentUser.name} &lt;{currentUser.email}&gt;
            </span>
          </div>
          <div className="flex items-baseline justify-between">
            <span className="text-slate-500 font-medium">Copy (CC):</span>
            <span className="font-mono text-[11px] text-slate-600 dark:text-slate-300 text-right">
              helpdesk@ingrainarchitects.com {associatedTicket?.department ? `· ${associatedTicket.department} Support Team` : ''}
            </span>
          </div>
          <div className="flex items-baseline justify-between">
            <span className="text-slate-500 font-medium">Subject:</span>
            <span className="font-semibold text-slate-900 dark:text-white text-right">
              {activeEmailModal.emailSubject || activeEmailModal.title}
            </span>
          </div>
          <div className="flex items-baseline justify-between text-[11px] text-slate-400">
            <span>Date:</span>
            <span className="font-mono">{new Date(activeEmailModal.createdAt).toLocaleString()}</span>
          </div>
        </div>

        {/* Email Body Content - Rendered with Ingrain Corporate Design */}
        <div className="p-6 overflow-y-auto space-y-6 text-sm text-slate-700 dark:text-slate-200">
          {/* Corporate Header */}
          <div className="flex items-center justify-between pb-4 border-b border-slate-200 dark:border-slate-800">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 bg-[#263238] rounded flex items-center justify-center text-white text-xs font-bold">
                IN
              </div>
              <div>
                <div className="font-bold text-[#263238] dark:text-white tracking-tight">
                  INGRAIN ARCHITECTS
                </div>
                <div className="text-[10px] text-slate-500 uppercase tracking-widest">
                  Internal Service Management Portal
                </div>
              </div>
            </div>
            <span className="text-xs font-mono text-[#FF6B00] font-semibold bg-[#FF6B00]/10 px-2 py-0.5 rounded">
              {activeEmailModal.ticketId || 'NOTIFICATION'}
            </span>
          </div>

          {/* Salutation & Message */}
          <div className="space-y-3">
            <p className="font-medium text-slate-900 dark:text-white">
              Hello {currentUser.name},
            </p>
            <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
              {activeEmailModal.message}
            </p>
            {activeEmailModal.emailSnippet && (
              <p className="text-slate-500 dark:text-slate-400 text-xs italic bg-slate-50 dark:bg-slate-900/40 p-3 rounded border-l-2 border-[#FF6B00]">
                &ldquo;{activeEmailModal.emailSnippet}&rdquo;
              </p>
            )}
          </div>

          {/* Ticket Snapshot Card if available */}
          {associatedTicket && (
            <div className="bg-slate-50 dark:bg-slate-900/50 rounded-lg p-4 border border-slate-200 dark:border-slate-800 space-y-3">
              <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                Ticket Summary
              </div>
              <div className="font-medium text-slate-900 dark:text-white">
                {associatedTicket.subject}
              </div>
              
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs pt-2 border-t border-slate-200 dark:border-slate-800">
                <div>
                  <span className="text-slate-400 block text-[11px]">Ticket ID</span>
                  <span className="font-mono font-medium text-slate-800 dark:text-slate-200">{associatedTicket.id}</span>
                </div>
                <div>
                  <span className="text-slate-400 block text-[11px]">Department</span>
                  <span className="font-medium text-slate-800 dark:text-slate-200">{associatedTicket.department}</span>
                </div>
                <div>
                  <span className="text-slate-400 block text-[11px]">Priority</span>
                  <span className={`font-semibold ${
                    associatedTicket.priority === 'Critical' ? 'text-red-600' :
                    associatedTicket.priority === 'High' ? 'text-amber-600' : 'text-slate-700 dark:text-slate-300'
                  }`}>
                    {associatedTicket.priority}
                  </span>
                </div>
                <div>
                  <span className="text-slate-400 block text-[11px]">Status</span>
                  <span className="font-medium text-slate-800 dark:text-slate-200">{associatedTicket.status}</span>
                </div>
              </div>

              {associatedTicket.assignedTo && (
                <div className="flex items-center gap-1.5 text-xs text-slate-600 dark:text-slate-400 pt-1">
                  <UserCheck className="w-3.5 h-3.5 text-emerald-600" />
                  <span>Assigned Agent: <strong className="text-slate-800 dark:text-slate-200">{associatedTicket.assignedTo.name}</strong></span>
                </div>
              )}
            </div>
          )}

          {/* Action Callout */}
          <div className="pt-2 flex items-center justify-between">
            {activeEmailModal.ticketId ? (
              <button
                onClick={handleOpenTicket}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-medium text-white bg-[#FF6B00] hover:bg-[#e05e00] rounded-lg transition-colors shadow-sm"
              >
                <span>View Ticket in Portal</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </button>
            ) : (
              <span />
            )}

            <div className="flex items-center gap-1.5 text-xs text-slate-400">
              <ShieldCheck className="w-3.5 h-3.5 text-slate-400" />
              <span>TLS Encrypted Internal Routing</span>
            </div>
          </div>

          {/* Footer disclaimer */}
          <div className="pt-4 border-t border-slate-100 dark:border-slate-800 text-[11px] text-slate-400 space-y-1">
            <p>This is an automated system email generated by Ingrain Architects Service Management Engine.</p>
            <p>Ingrain Architects Pvt. Ltd. · Mumbai Studio · helpdesk@ingrainarchitects.com</p>
          </div>
        </div>
      </div>
    </div>
  );
};
