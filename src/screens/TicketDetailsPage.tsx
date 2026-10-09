import React, { useState } from 'react';
import { useHelpDesk } from '../context/HelpDeskContext';
import { TicketStatus, TicketPriority, TicketAttachment } from '../types';
import { 
  ArrowLeft, 
  Send, 
  Paperclip, 
  Lock, 
  Unlock, 
  Clock, 
  UserCheck, 
  FileText, 
  Star, 
  CheckCircle, 
  History, 
  Mail, 
  MessageSquare, 
  AlertTriangle,
  Building,
  Calendar,
  X,
  RotateCcw
} from 'lucide-react';

interface TicketDetailsPageProps {
  ticketId: string;
  onBack: () => void;
}

export const TicketDetailsPage: React.FC<TicketDetailsPageProps> = ({ ticketId, onBack }) => {
  const { 
    tickets, 
    currentUser, 
    users, 
    updateTicketStatus, 
    assignTicket, 
    updateTicketPriority, 
    addComment, 
    rateTicket, 
    closeTicket,
    reopenTicket,
    setActiveEmailModal,
    notifications
  } = useHelpDesk();

  const [commentText, setCommentText] = useState('');
  const [isInternalNote, setIsInternalNote] = useState(false);
  const [resolutionNotes, setResolutionNotes] = useState('');
  const [showStatusModal, setShowStatusModal] = useState(false);
  const [showReopenModal, setShowReopenModal] = useState(false);
  const [reopenReason, setReopenReason] = useState('');
  const [pendingStatus, setPendingStatus] = useState<TicketStatus | null>(null);
  const [attachments, setAttachments] = useState<TicketAttachment[]>([]);
  const [activeTab, setActiveTab] = useState<'activity' | 'history'>('activity');

  const ticket = tickets.find(t => t.id === ticketId);

  if (!currentUser) return null;

  if (!ticket) {
    return (
      <div className="p-8 text-center bg-white dark:bg-[#1E262B] rounded-xl border border-slate-200 dark:border-slate-800 space-y-4">
        <h2 className="text-lg font-bold text-slate-800 dark:text-slate-200">Ticket Not Found</h2>
        <p className="text-xs text-slate-500">The requested ticket {ticketId} does not exist or has been removed.</p>
        <button
          onClick={onBack}
          className="px-4 py-2 bg-[#FF6B00] text-white text-xs font-semibold rounded-lg"
        >
          Return to List
        </button>
      </div>
    );
  }

  const isSuperAdmin = currentUser.role === 'Super Admin';
  const isAgent = currentUser.role.includes('Agent');
  const isAgentOrAdmin = isSuperAdmin || isAgent;
  const isRequester = currentUser.id === ticket.employeeId;

  // Department agents for reassignment
  const departmentAgents = users.filter(u => 
    (u.role.includes('Agent') || u.role === 'Super Admin') && 
    (u.department === ticket.department || isSuperAdmin)
  );

  const handleStatusChangeRequest = (newStatus: TicketStatus) => {
    if (newStatus === 'Resolved' || newStatus === 'Closed') {
      setPendingStatus(newStatus);
      setShowStatusModal(true);
    } else {
      updateTicketStatus(ticket.id, newStatus);
    }
  };

  const handleConfirmStatusChange = () => {
    if (!pendingStatus) return;
    updateTicketStatus(ticket.id, pendingStatus, resolutionNotes);
    setShowStatusModal(false);
    setPendingStatus(null);
    setResolutionNotes('');
  };

  const handleConfirmReopen = () => {
    reopenTicket(ticket.id, reopenReason.trim() || 'Ticket reopened for further action');
    setShowReopenModal(false);
    setReopenReason('');
  };

  const handleSendComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!commentText.trim()) return;

    addComment(ticket.id, commentText, isInternalNote, attachments);
    setCommentText('');
    setAttachments([]);
    setIsInternalNote(false);
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    const newAtts: TicketAttachment[] = Array.from(files).map((f, i) => ({
      id: `att_${Date.now()}_${i}`,
      name: f.name,
      size: `${(f.size / 1024).toFixed(1)} KB`,
      type: f.type || 'application/octet-stream',
      uploadedAt: new Date().toISOString(),
      uploadedBy: currentUser.name
    }));

    setAttachments(prev => [...prev, ...newAtts]);
  };

  // Find related email notification to preview
  const ticketNotification = notifications.find(n => n.ticketId === ticket.id);

  return (
    <div className="space-y-6 animate-in fade-in duration-150">
      
      {/* Top Back bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-4">
        <div className="flex items-center gap-3">
          <button
            onClick={onBack}
            className="p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500 hover:text-slate-800 dark:hover:text-slate-200 transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-mono text-base font-bold text-[#FF6B00]">
                {ticket.id}
              </span>
              <span className="text-slate-400">·</span>
              <span className="text-xs text-slate-500 dark:text-slate-400 font-semibold">
                {ticket.department}
              </span>
              <span className="text-slate-400">/</span>
              <span className="text-xs text-slate-500 dark:text-slate-400">
                {ticket.category}
              </span>
            </div>
            <h1 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white mt-0.5">
              {ticket.subject}
            </h1>
          </div>
        </div>

        {/* Quick status preview button for email */}
        <div className="flex items-center gap-2 self-start sm:self-center">
          {ticketNotification && (
            <button
              onClick={() => setActiveEmailModal(ticketNotification)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-slate-700 dark:text-slate-300 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-lg transition-colors border border-slate-200 dark:border-slate-700"
            >
              <Mail className="w-3.5 h-3.5 text-[#FF6B00]" />
              <span>Inspect Email Notification</span>
            </button>
          )}

          {isRequester && ticket.status !== 'Closed' && (
            <button
              onClick={() => closeTicket(ticket.id)}
              className="px-3 py-1.5 text-xs font-semibold text-slate-600 dark:text-slate-300 bg-slate-100 dark:bg-slate-800 hover:bg-red-50 hover:text-red-600 dark:hover:bg-red-950/30 dark:hover:text-red-400 rounded-lg transition-colors"
            >
              Close Request
            </button>
          )}

          {(ticket.status === 'Closed' || ticket.status === 'Resolved') && (
            <button
              onClick={() => setShowReopenModal(true)}
              className="px-3 py-1.5 text-xs font-semibold text-amber-700 dark:text-amber-300 bg-amber-50 dark:bg-amber-950/40 hover:bg-amber-100 dark:hover:bg-amber-900/40 rounded-lg transition-colors border border-amber-200 dark:border-amber-800 flex items-center gap-1.5 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reopen Ticket</span>
            </button>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left 2 Cols: Description, Comments / Timeline */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* Main Description Box */}
          <div className="bg-white dark:bg-[#1E262B] rounded-xl border border-slate-200 dark:border-slate-800 p-5 sm:p-6 shadow-xs space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800/80 pb-3">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-full bg-[#263238] dark:bg-slate-700 text-white flex items-center justify-center font-bold text-xs">
                  {ticket.employeeName.split(' ').map(n => n[0]).join('')}
                </div>
                <div>
                  <div className="text-xs font-bold text-slate-900 dark:text-white">
                    {ticket.employeeName}
                  </div>
                  <div className="text-[10px] text-slate-400">
                    Requester ({ticket.employeeCode}) · {ticket.employeeEmail}
                  </div>
                </div>
              </div>

              <span className="text-[11px] font-mono text-slate-400">
                Created: {new Date(ticket.createdAt).toLocaleString()}
              </span>
            </div>

            <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-200 whitespace-pre-wrap leading-relaxed">
              {ticket.description}
            </p>

            {/* Initial attachments if any */}
            {ticket.attachments && ticket.attachments.length > 0 && (
              <div className="pt-3 border-t border-slate-100 dark:border-slate-800">
                <div className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-2">
                  Attached Files ({ticket.attachments.length})
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {ticket.attachments.map(att => (
                    <div
                      key={att.id}
                      className="flex items-center justify-between p-2.5 rounded-lg bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 text-xs"
                    >
                      <div className="flex items-center gap-2 truncate pr-2">
                        <FileText className="w-4 h-4 text-[#FF6B00] shrink-0" />
                        <span className="font-medium text-slate-800 dark:text-slate-200 truncate">{att.name}</span>
                      </div>
                      <span className="text-[10px] font-mono text-slate-400 shrink-0">{att.size}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Resolution Notes callout if resolved */}
            {ticket.resolutionNotes && (
              <div className="p-4 rounded-xl bg-emerald-50 dark:bg-emerald-950/20 border border-emerald-200 dark:border-emerald-900/50 space-y-1">
                <div className="flex items-center gap-2 text-xs font-bold text-emerald-800 dark:text-emerald-300">
                  <CheckCircle className="w-4 h-4" />
                  <span>Resolution Summary</span>
                </div>
                <p className="text-xs text-emerald-900 dark:text-emerald-200 leading-relaxed">
                  {ticket.resolutionNotes}
                </p>
                {ticket.resolvedAt && (
                  <span className="text-[10px] font-mono text-emerald-600 dark:text-emerald-400 block pt-1">
                    Resolved at {new Date(ticket.resolvedAt).toLocaleString()}
                  </span>
                )}
              </div>
            )}

            {/* Rating Section if resolved */}
            {(ticket.status === 'Resolved' || ticket.status === 'Closed') && isRequester && (
              <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <span className="text-xs font-bold text-slate-900 dark:text-white">
                    Rate Your Support Experience
                  </span>
                  <p className="text-[11px] text-slate-400">
                    How satisfied are you with this resolution?
                  </p>
                </div>
                <div className="flex items-center gap-1">
                  {[1, 2, 3, 4, 5].map(star => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => rateTicket(ticket.id, star)}
                      className="p-1 hover:scale-110 transition-transform"
                    >
                      <Star
                        className={`w-5 h-5 ${
                          (ticket.satisfactionRating || 0) >= star
                            ? 'text-amber-400 fill-amber-400'
                            : 'text-slate-300 dark:text-slate-600'
                        }`}
                      />
                    </button>
                  ))}
                  {ticket.satisfactionRating && (
                    <span className="text-xs font-bold font-mono ml-1 text-slate-600 dark:text-slate-300">
                      {ticket.satisfactionRating}/5
                    </span>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Activity / Audit History Segmented Tabs */}
          <div className="bg-white dark:bg-[#1E262B] rounded-xl border border-slate-200 dark:border-slate-800 shadow-xs overflow-hidden">
            <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 px-5 py-3 bg-slate-50/50 dark:bg-slate-900/40">
              <div className="flex items-center gap-1 bg-slate-200/80 dark:bg-slate-800 p-0.5 rounded-lg text-xs font-medium">
                <button
                  onClick={() => setActiveTab('activity')}
                  className={`px-3 py-1.5 rounded-md transition-all ${
                    activeTab === 'activity'
                      ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white font-bold shadow-xs'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  Conversation ({ticket.comments.length})
                </button>
                <button
                  onClick={() => setActiveTab('history')}
                  className={`px-3 py-1.5 rounded-md transition-all ${
                    activeTab === 'history'
                      ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white font-bold shadow-xs'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  Audit History ({ticket.auditLog.length})
                </button>
              </div>

              {isAgentOrAdmin && (
                <span className="text-[11px] text-slate-400 flex items-center gap-1">
                  <Lock className="w-3 h-3 text-amber-500" />
                  <span>Internal notes enabled</span>
                </span>
              )}
            </div>

            {/* Conversation Feed */}
            {activeTab === 'activity' ? (
              <div className="p-5 space-y-4">
                {ticket.comments.length === 0 ? (
                  <div className="p-6 text-center text-xs text-slate-400">
                    No comments or replies yet.
                  </div>
                ) : (
                  ticket.comments.map(c => {
                    // Hide internal notes from standard employees if they are not agent
                    if (c.isInternalNote && !isAgentOrAdmin) return null;

                    return (
                      <div
                        key={c.id}
                        className={`p-4 rounded-xl text-xs space-y-2 border transition-all ${
                          c.isInternalNote
                            ? 'bg-amber-50/70 dark:bg-amber-950/20 border-amber-200 dark:border-amber-900/50'
                            : 'bg-slate-50 dark:bg-slate-900/50 border-slate-200 dark:border-slate-800'
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <span className="font-bold text-slate-900 dark:text-white">
                              {c.authorName}
                            </span>
                            <span className="text-[10px] text-slate-400 capitalize">
                              ({c.authorRole}{c.authorDepartment ? ` · ${c.authorDepartment}` : ''})
                            </span>
                            {c.isInternalNote && (
                              <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[10px] font-semibold bg-amber-100 text-amber-800 dark:bg-amber-900 dark:text-amber-200">
                                <Lock className="w-2.5 h-2.5" />
                                <span>Internal Note</span>
                              </span>
                            )}
                          </div>
                          <span className="text-[10px] font-mono text-slate-400">
                            {new Date(c.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })} · {new Date(c.createdAt).toLocaleDateString()}
                          </span>
                        </div>

                        <p className="text-slate-700 dark:text-slate-200 leading-relaxed whitespace-pre-wrap">
                          {c.content}
                        </p>

                        {/* Attachments inside comment */}
                        {c.attachments && c.attachments.length > 0 && (
                          <div className="pt-2 flex flex-wrap gap-2">
                            {c.attachments.map(att => (
                              <span
                                key={att.id}
                                className="inline-flex items-center gap-1 px-2 py-1 rounded bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-[11px]"
                              >
                                <Paperclip className="w-3 h-3 text-[#FF6B00]" />
                                <span>{att.name}</span>
                              </span>
                            ))}
                          </div>
                        )}
                      </div>
                    );
                  })
                )}

                {/* Reply Input Form */}
                <form onSubmit={handleSendComment} className="pt-3 border-t border-slate-100 dark:border-slate-800 space-y-3">
                  {isAgentOrAdmin && (
                    <div className="flex items-center gap-4 text-xs">
                      <label className="flex items-center gap-1.5 cursor-pointer font-medium text-slate-700 dark:text-slate-300">
                        <input
                          type="checkbox"
                          checked={isInternalNote}
                          onChange={e => setIsInternalNote(e.target.checked)}
                          className="rounded text-[#FF6B00] focus:ring-[#FF6B00]"
                        />
                        <span>Post as Internal Department Note (hidden from requester)</span>
                      </label>
                    </div>
                  )}

                  <div className="relative">
                    <textarea
                      rows={3}
                      value={commentText}
                      onChange={e => setCommentText(e.target.value)}
                      placeholder={
                        isInternalNote
                          ? "Add internal technical note or handoff details for the department..."
                          : "Type a response or update to the requester..."
                      }
                      className={`w-full p-3 text-xs rounded-lg border focus:outline-hidden focus:ring-1 focus:ring-[#FF6B00] ${
                        isInternalNote
                          ? 'bg-amber-50/50 dark:bg-amber-950/20 border-amber-300 dark:border-amber-800'
                          : 'bg-slate-50 dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white'
                      }`}
                    />
                  </div>

                  {attachments.length > 0 && (
                    <div className="flex flex-wrap gap-2">
                      {attachments.map(att => (
                        <div
                          key={att.id}
                          className="flex items-center gap-1.5 px-2 py-1 rounded bg-slate-100 dark:bg-slate-800 text-[11px]"
                        >
                          <FileText className="w-3 h-3 text-[#FF6B00]" />
                          <span className="truncate max-w-[120px]">{att.name}</span>
                          <button
                            type="button"
                            onClick={() => setAttachments(prev => prev.filter(a => a.id !== att.id))}
                            className="text-slate-400 hover:text-red-500"
                          >
                            <X className="w-3 h-3" />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}

                  <div className="flex items-center justify-between pt-1">
                    <label className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer transition-colors">
                      <Paperclip className="w-3.5 h-3.5" />
                      <span>Attach file</span>
                      <input
                        type="file"
                        multiple
                        onChange={handleFileUpload}
                        className="hidden"
                      />
                    </label>

                    <button
                      type="submit"
                      disabled={!commentText.trim()}
                      className={`flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold text-white transition-colors disabled:opacity-50 ${
                        isInternalNote
                          ? 'bg-amber-700 hover:bg-amber-800'
                          : 'bg-[#FF6B00] hover:bg-[#e05e00]'
                      }`}
                    >
                      <span>{isInternalNote ? 'Save Internal Note' : 'Post Reply'}</span>
                      <Send className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </form>
              </div>
            ) : (
              /* Audit History Timeline */
              <div className="p-5 space-y-4">
                <div className="relative pl-6 space-y-6 before:absolute before:left-2.5 before:top-2 before:bottom-2 before:w-0.5 before:bg-slate-200 dark:before:bg-slate-800">
                  {ticket.auditLog.map(audit => (
                    <div key={audit.id} className="relative text-xs space-y-1">
                      <div className="absolute -left-6 top-1 w-2.5 h-2.5 rounded-full bg-[#FF6B00] ring-4 ring-white dark:ring-[#1E262B]" />
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-slate-900 dark:text-white">
                          {audit.action}
                        </span>
                        <span className="text-[10px] font-mono text-slate-400">
                          {new Date(audit.timestamp).toLocaleString()}
                        </span>
                      </div>
                      <p className="text-slate-600 dark:text-slate-400 text-[11px]">
                        {audit.details}
                      </p>
                      <span className="text-[10px] text-slate-400 block font-mono">
                        Actor: {audit.actorName} ({audit.actorRole})
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

        </div>

        {/* Right 1 Col: Ticket Meta & Agent Controls */}
        <div className="space-y-5">
          
          {/* Status & Priority Card */}
          <div className="bg-white dark:bg-[#1E262B] rounded-xl border border-slate-200 dark:border-slate-800 p-5 shadow-xs space-y-4">
            <div className="text-xs font-bold text-slate-400 uppercase tracking-wider">
              Ticket State
            </div>

            {/* Current Status selector (active for agents/admins, badge for employees) */}
            <div>
              <span className="text-[11px] text-slate-400 block mb-1">Status</span>
              {isAgentOrAdmin ? (
                <select
                  value={ticket.status}
                  onChange={e => handleStatusChangeRequest(e.target.value as TicketStatus)}
                  className="w-full p-2 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg text-xs font-semibold text-slate-900 dark:text-white focus:outline-hidden focus:ring-1 focus:ring-[#FF6B00]"
                >
                  <option value="New">New</option>
                  <option value="Assigned">Assigned</option>
                  <option value="In Progress">In Progress</option>
                  <option value="Waiting for Employee">Waiting for Employee</option>
                  <option value="Waiting for Vendor">Waiting for Vendor</option>
                  <option value="On Hold">On Hold</option>
                  <option value="Resolved">Resolved</option>
                  <option value="Closed">Closed</option>
                  <option value="Reopened">Reopened</option>
                </select>
              ) : (
                <div className={`inline-flex px-3 py-1 rounded-md text-xs font-bold capitalize ${
                  ticket.status === 'Resolved' ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300' :
                  ticket.status === 'In Progress' ? 'bg-blue-50 text-blue-700 dark:bg-blue-950 dark:text-blue-300' :
                  ticket.status === 'Waiting for Employee' ? 'bg-amber-50 text-amber-700 dark:bg-amber-950 dark:text-amber-300' :
                  ticket.status === 'Waiting for Vendor' ? 'bg-purple-50 text-purple-700 dark:bg-purple-950 dark:text-purple-300' :
                  ticket.status === 'On Hold' ? 'bg-orange-50 text-orange-700 dark:bg-orange-950 dark:text-orange-300' :
                  ticket.status === 'Reopened' ? 'bg-rose-50 text-rose-700 dark:bg-rose-950 dark:text-rose-300' :
                  ticket.status === 'New' ? 'bg-sky-50 text-sky-700 dark:bg-sky-950 dark:text-sky-300' :
                  ticket.status === 'Assigned' ? 'bg-indigo-50 text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300' :
                  'bg-slate-100 text-slate-800 dark:bg-slate-800 dark:text-slate-200'
                }`}>
                  {ticket.status}
                </div>
              )}
            </div>

            {/* Priority selector */}
            <div>
              <span className="text-[11px] text-slate-400 block mb-1">Priority</span>
              {isAgentOrAdmin ? (
                <select
                  value={ticket.priority}
                  onChange={e => updateTicketPriority(ticket.id, e.target.value as TicketPriority)}
                  className="w-full p-2 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg text-xs font-semibold text-slate-900 dark:text-white focus:outline-hidden focus:ring-1 focus:ring-[#FF6B00]"
                >
                  <option value="Low">Low</option>
                  <option value="Medium">Medium</option>
                  <option value="High">High</option>
                  <option value="Critical">Critical</option>
                </select>
              ) : (
                <span className={`text-xs font-bold ${
                  ticket.priority === 'Critical' ? 'text-red-600' :
                  ticket.priority === 'High' ? 'text-amber-600' : 'text-slate-700 dark:text-slate-300'
                }`}>
                  {ticket.priority} Priority
                </span>
              )}
            </div>

            {/* Assignee Box */}
            <div className="pt-2 border-t border-slate-100 dark:border-slate-800 space-y-1.5">
              <span className="text-[11px] text-slate-400 block">Assigned Specialist</span>
              {isAgentOrAdmin ? (
                <select
                  value={ticket.assignedTo?.id || ''}
                  onChange={e => assignTicket(ticket.id, e.target.value)}
                  className="w-full p-2 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg text-xs text-slate-900 dark:text-white focus:outline-hidden focus:ring-1 focus:ring-[#FF6B00]"
                >
                  <option value="">Unassigned</option>
                  {departmentAgents.map(ag => (
                    <option key={ag.id} value={ag.id}>
                      {ag.name} ({ag.department})
                    </option>
                  ))}
                </select>
              ) : (
                <div className="flex items-center gap-2 text-xs font-medium text-slate-800 dark:text-slate-200">
                  <UserCheck className="w-4 h-4 text-emerald-600" />
                  <span>{ticket.assignedTo?.name || 'Pending assignment'}</span>
                </div>
              )}
            </div>

            {/* Department info */}
            <div className="pt-2 border-t border-slate-100 dark:border-slate-800 text-xs space-y-1">
              <div className="flex justify-between">
                <span className="text-slate-400">Department:</span>
                <span className="font-semibold text-slate-900 dark:text-white">{ticket.department}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Category:</span>
                <span className="font-semibold text-slate-900 dark:text-white">{ticket.category}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Target SLA:</span>
                <span className="font-mono text-emerald-600">Active</span>
              </div>
            </div>
          </div>

          {/* Quick Notification View */}
          <div className="bg-slate-50 dark:bg-slate-900/40 p-4 rounded-xl border border-slate-200 dark:border-slate-800 text-xs space-y-2">
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
              Automated Email Trigger
            </span>
            <p className="text-[11px] text-slate-500 dark:text-slate-400">
              When ticket status changes, the Ingrain notification service automatically dispatches email updates to requester and department queues.
            </p>
            {ticketNotification && (
              <button
                onClick={() => setActiveEmailModal(ticketNotification)}
                className="w-full mt-2 py-2 px-3 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:border-[#FF6B00] rounded-lg text-[#FF6B00] font-semibold text-xs flex items-center justify-center gap-1.5 transition-colors"
              >
                <Mail className="w-3.5 h-3.5" />
                <span>Open Email Dispatch Payload</span>
              </button>
            )}
          </div>

        </div>

      </div>

      {/* Resolution Notes Modal */}
      {showStatusModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-in fade-in duration-150">
          <div className="w-full max-w-md bg-white dark:bg-[#1E262B] rounded-xl shadow-2xl border border-slate-200 dark:border-slate-800 p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                Mark Ticket as {pendingStatus}
              </h3>
              <button onClick={() => setShowStatusModal(false)} className="text-slate-400">
                <X className="w-4 h-4" />
              </button>
            </div>
            
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Please provide resolution notes explaining what steps were taken. This will be sent to the employee and logged in the permanent audit trail.
            </p>

            <textarea
              rows={3}
              value={resolutionNotes}
              onChange={e => setResolutionNotes(e.target.value)}
              placeholder="e.g. Cleared CUDA cache, updated NVIDIA studio driver to v560.81, verified test render completed..."
              required
              className="w-full p-2.5 text-xs bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-hidden focus:ring-1 focus:ring-[#FF6B00]"
            />

            <div className="flex justify-end gap-2 pt-2">
              <button
                onClick={() => setShowStatusModal(false)}
                className="px-3 py-1.5 text-xs text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg"
              >
                Cancel
              </button>
              <button
                onClick={handleConfirmStatusChange}
                className="px-4 py-1.5 text-xs font-semibold text-white bg-[#FF6B00] hover:bg-[#e05e00] rounded-lg transition-colors"
              >
                Confirm {pendingStatus}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Reopen Ticket Modal */}
      {showReopenModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-in fade-in duration-150">
          <div className="w-full max-w-md bg-white dark:bg-[#1E262B] rounded-xl shadow-2xl border border-slate-200 dark:border-slate-800 p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <RotateCcw className="w-4 h-4 text-[#FF6B00]" />
                <span>Reopen Support Ticket</span>
              </h3>
              <button onClick={() => setShowReopenModal(false)} className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 cursor-pointer">
                <X className="w-4 h-4" />
              </button>
            </div>
            
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Provide a reason or details on why this request needs to be reopened. The assigned team will be notified immediately and the status transitioned to Reopened.
            </p>

            <textarea
              rows={3}
              value={reopenReason}
              onChange={e => setReopenReason(e.target.value)}
              placeholder="e.g. Issue recurred after workstation restart, or additional contract clauses need review..."
              className="w-full p-2.5 text-xs bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-hidden focus:ring-1 focus:ring-[#FF6B00]"
            />

            <div className="flex justify-end gap-2 pt-2">
              <button
                onClick={() => setShowReopenModal(false)}
                className="px-3 py-1.5 text-xs text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg cursor-pointer"
              >
                Cancel
              </button>
              <button
                onClick={handleConfirmReopen}
                className="px-4 py-1.5 text-xs font-semibold text-white bg-[#FF6B00] hover:bg-[#e05e00] rounded-lg transition-colors flex items-center gap-1.5 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Confirm Reopen</span>
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
