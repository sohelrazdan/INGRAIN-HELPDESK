import React, { useState, useEffect } from 'react';
import { useHelpDesk } from '../context/HelpDeskContext';
import { 
  DepartmentType, 
  TicketPriority, 
  TicketAttachment 
} from '../types';
import { 
  UploadCloud, 
  X, 
  FileText, 
  CheckCircle2, 
  Lightbulb, 
  ArrowRight, 
  AlertCircle, 
  ExternalLink,
  Sparkles,
  Info,
  Laptop,
  Users,
  Building2,
  Receipt,
  Plane
} from 'lucide-react';

interface RaiseTicketPageProps {
  initialDepartment?: DepartmentType;
  initialDraft?: {
    department: DepartmentType;
    category: string;
    priority: TicketPriority;
    subject: string;
    description: string;
  };
  onTicketCreated: (ticketId: string) => void;
  onNavigateToArticle: (articleId: string) => void;
  onCancel: () => void;
}

export const RaiseTicketPage: React.FC<RaiseTicketPageProps> = ({
  initialDepartment,
  initialDraft,
  onTicketCreated,
  onNavigateToArticle,
  onCancel
}) => {
  const { currentUser, departments, createTicket, articles } = useHelpDesk();

  if (!currentUser) return null;

  const [selectedDept, setSelectedDept] = useState<DepartmentType>(
    initialDraft?.department || initialDepartment || 'IT Support'
  );
  const [selectedCategory, setSelectedCategory] = useState<string>(
    initialDraft?.category || ''
  );
  const [priority, setPriority] = useState<TicketPriority>(
    initialDraft?.priority || 'Medium'
  );
  const [subject, setSubject] = useState<string>(
    initialDraft?.subject || ''
  );
  const [description, setDescription] = useState<string>(
    initialDraft?.description || ''
  );
  const [attachments, setAttachments] = useState<TicketAttachment[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [createdTicketId, setCreatedTicketId] = useState<string | null>(null);
  const [createdTicketStatus, setCreatedTicketStatus] = useState<string>('Assigned');

  // Ordered department list matching specifications
  const departmentOrder: DepartmentType[] = [
    'IT Support',
    'HR Support',
    'Finance Support',
    'Admin Support',
    'Contracts'
  ];

  const sortedDepartments = [...departments].sort((a, b) => {
    const idxA = departmentOrder.indexOf(a.name);
    const idxB = departmentOrder.indexOf(b.name);
    return (idxA !== -1 ? idxA : 99) - (idxB !== -1 ? idxB : 99);
  });

  // Keep category in sync with department
  const currentDeptObj = departments.find(d => d.name === selectedDept);
  const categories = currentDeptObj?.categories || [];

  useEffect(() => {
    if (initialDraft?.category && categories.includes(initialDraft.category)) {
      setSelectedCategory(initialDraft.category);
    } else if (categories.length > 0 && !categories.includes(selectedCategory)) {
      setSelectedCategory(categories[0]);
    }
  }, [selectedDept, categories, initialDraft]);

  // Live suggestions from Knowledge Base based on subject or category
  const suggestedArticles = articles.filter(art => {
    const q = (subject + ' ' + selectedCategory).toLowerCase();
    if (q.length < 3) return false;
    return (
      art.title.toLowerCase().includes(q) ||
      art.tags.some(t => q.includes(t.toLowerCase())) ||
      (selectedDept === 'IT Support' && (art.tags.includes('Revit') || art.tags.includes('VPN'))) ||
      (selectedDept === 'Admin Support' && art.tags.includes('Plotter')) ||
      (selectedDept === 'Finance Support' && art.tags.includes('Travel'))
    );
  }).slice(0, 3);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    const newAttachments: TicketAttachment[] = Array.from(files).map((file, idx) => ({
      id: `att_${Date.now()}_${idx}`,
      name: file.name,
      size: `${(file.size / 1024).toFixed(1)} KB`,
      type: file.type || 'application/octet-stream',
      uploadedAt: new Date().toISOString(),
      uploadedBy: currentUser.name
    }));

    setAttachments(prev => [...prev, ...newAttachments]);
  };

  const handleRemoveAttachment = (id: string) => {
    setAttachments(prev => prev.filter(a => a.id !== id));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!subject.trim() || !description.trim()) return;

    setIsSubmitting(true);

    try {
      const ticket = createTicket({
        department: selectedDept,
        category: selectedCategory || categories[0],
        priority,
        subject: subject.trim(),
        description: description.trim(),
        attachments
      });

      if (ticket && ticket.id) {
        setCreatedTicketId(ticket.id);
        setCreatedTicketStatus(ticket.status || 'Assigned');
      }
    } catch (err: any) {
      console.error('Database ticket insertion failed:', err);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleRaiseAnotherTicket = () => {
    setCreatedTicketId(null);
    setSubject('');
    setDescription('');
    setAttachments([]);
  };

  return (
    <div className="max-w-5xl mx-auto space-y-6 animate-in fade-in duration-150">
      
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-200 dark:border-slate-800 pb-4">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-[#263238] dark:text-white tracking-tight">
            Raise Support Request
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            Submit a support ticket for IT Support, HR Support, Finance Support, Admin Support, or Contracts.
          </p>
        </div>
        <button
          onClick={onCancel}
          className="self-start sm:self-center px-3 py-1.5 text-xs text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
        >
          Cancel
        </button>
      </div>

      {/* Confirmation View: Only displayed upon successful database insertion */}
      {createdTicketId ? (
        <div className="bg-white dark:bg-[#1E262B] rounded-2xl p-6 sm:p-8 border border-emerald-200 dark:border-emerald-900/50 shadow-xl text-center space-y-6 max-w-xl mx-auto animate-in zoom-in-95 duration-150">
          <div className="w-16 h-16 rounded-full bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600 flex items-center justify-center mx-auto shadow-inner">
            <CheckCircle2 className="w-9 h-9" />
          </div>

          <div className="space-y-1.5">
            <span className="text-xs font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
              Registration Successful
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#263238] dark:text-white tracking-tight">
              Ticket Submitted Successfully
            </h2>
            <div className="inline-block mt-1 font-mono text-base font-bold text-[#FF6B00] bg-orange-50 dark:bg-orange-950/40 px-3 py-1 rounded-md border border-orange-200 dark:border-orange-900/60">
              {createdTicketId}
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 max-w-md mx-auto pt-1 leading-relaxed">
              Your support ticket has been committed to the database and routed to {selectedDept}. Confirmation email dispatched to <span className="font-semibold text-slate-700 dark:text-slate-200">{currentUser.email}</span> with a copy to <span className="font-mono text-[11px]">helpdesk@ingrainarchitects.com</span>.
            </p>
          </div>

          <div className="p-4 sm:p-5 bg-slate-50 dark:bg-slate-900/60 rounded-xl text-xs text-left space-y-2.5 border border-slate-200 dark:border-slate-800">
            <div className="flex justify-between items-center py-1 border-b border-slate-200/60 dark:border-slate-800/60">
              <span className="text-slate-500">Ticket ID:</span>
              <span className="font-mono font-bold text-slate-900 dark:text-white">{createdTicketId}</span>
            </div>
            <div className="flex justify-between items-center py-1 border-b border-slate-200/60 dark:border-slate-800/60">
              <span className="text-slate-500">Department:</span>
              <span className="font-semibold text-slate-800 dark:text-slate-200">{selectedDept}</span>
            </div>
            <div className="flex justify-between items-center py-1 border-b border-slate-200/60 dark:border-slate-800/60">
              <span className="text-slate-500">Category:</span>
              <span className="font-semibold text-slate-800 dark:text-slate-200">{selectedCategory}</span>
            </div>
            <div className="flex justify-between items-center py-1 border-b border-slate-200/60 dark:border-slate-800/60">
              <span className="text-slate-500">Priority:</span>
              <span className={`font-semibold px-2 py-0.5 rounded text-[11px] ${
                priority === 'Critical' ? 'bg-red-100 text-red-700 dark:bg-red-950/80 dark:text-red-300' :
                priority === 'High' ? 'bg-amber-100 text-amber-700 dark:bg-amber-950/80 dark:text-amber-300' :
                priority === 'Medium' ? 'bg-blue-100 text-blue-700 dark:bg-blue-950/80 dark:text-blue-300' :
                'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300'
              }`}>{priority}</span>
            </div>
            <div className="flex justify-between items-center py-1 border-b border-slate-200/60 dark:border-slate-800/60">
              <span className="text-slate-500">Status:</span>
              <span className="font-semibold text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/60 px-2 py-0.5 rounded text-[11px]">
                {createdTicketStatus}
              </span>
            </div>
            <div className="flex justify-between items-start py-1">
              <span className="text-slate-500 shrink-0">Subject:</span>
              <span className="font-medium text-slate-800 dark:text-slate-200 text-right truncate max-w-[280px]">{subject}</span>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
            <button
              onClick={() => onTicketCreated(createdTicketId)}
              className="w-full sm:w-auto px-6 py-2.5 bg-[#FF6B00] hover:bg-[#e05e00] text-white text-xs font-semibold rounded-lg transition-colors shadow-xs flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>View My Ticket</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              onClick={handleRaiseAnotherTicket}
              className="w-full sm:w-auto px-5 py-2.5 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 text-xs font-semibold rounded-lg transition-colors cursor-pointer"
            >
              Raise Another Ticket
            </button>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Main Ticket Form (2 Cols) */}
          <div className="lg:col-span-2">
            <form onSubmit={handleSubmit} className="bg-white dark:bg-[#1E262B] p-6 sm:p-7 rounded-xl border border-slate-200 dark:border-slate-800 shadow-xs space-y-6 text-xs">
              
              {/* Requester Identity Strip */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-3.5 bg-slate-50 dark:bg-slate-900/60 rounded-lg border border-slate-200 dark:border-slate-800">
                <div>
                  <span className="text-slate-400 text-[11px] block">Employee Name</span>
                  <span className="font-semibold text-slate-900 dark:text-white text-xs">
                    {currentUser.name}
                  </span>
                  <span className="text-[11px] text-slate-500 block">{currentUser.email}</span>
                </div>
                <div>
                  <span className="text-slate-400 text-[11px] block">Employee ID & Role</span>
                  <span className="font-mono font-semibold text-slate-900 dark:text-white text-xs">
                    {currentUser.employeeCode}
                  </span>
                  <span className="text-[11px] text-slate-500 block">{currentUser.designation}</span>
                </div>
              </div>

              {/* Department Selector with Professional Subtle Light Colors */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className="block text-slate-800 dark:text-slate-200 font-bold">
                    Select Department <span className="text-red-500">*</span>
                  </label>
                  <span className="text-[11px] text-slate-400">
                    5 Active Service Divisions
                  </span>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5">
                  {sortedDepartments.map(dept => {
                    const isSelected = selectedDept === dept.name;

                    // Subtle, professional department-specific light shades
                    // IT Support uses specified background color #EAF4FF
                    const deptStyleMap: Record<string, { base: string; active: string; iconBg: string }> = {
                      'IT Support': {
                        base: 'bg-[#EAF4FF] border-sky-200 text-sky-950 hover:bg-[#DDEEFF] hover:border-sky-300 dark:bg-sky-950/40 dark:border-sky-800 dark:text-sky-100 dark:hover:bg-sky-900/40',
                        active: 'bg-[#DBEAFE] border-sky-600 text-sky-950 ring-2 ring-sky-500/50 shadow-xs dark:bg-sky-900/60 dark:border-sky-400 dark:text-white',
                        iconBg: 'bg-sky-100 dark:bg-sky-900/80 text-sky-700 dark:text-sky-300'
                      },
                      'HR Support': {
                        base: 'bg-[#FDF2F8] border-pink-200 text-pink-950 hover:bg-[#FCE7F3] hover:border-pink-300 dark:bg-pink-950/40 dark:border-pink-900 dark:text-pink-100 dark:hover:bg-pink-900/40',
                        active: 'bg-[#FCE7F3] border-pink-600 text-pink-950 ring-2 ring-pink-500/50 shadow-xs dark:bg-pink-900/60 dark:border-pink-400 dark:text-white',
                        iconBg: 'bg-pink-100 dark:bg-pink-900/80 text-pink-700 dark:text-pink-300'
                      },
                      'Finance Support': {
                        base: 'bg-[#FEFCE8] border-amber-200 text-amber-950 hover:bg-[#FEF9C3] hover:border-amber-300 dark:bg-amber-950/40 dark:border-amber-900 dark:text-amber-100 dark:hover:bg-amber-900/40',
                        active: 'bg-[#FEF9C3] border-amber-600 text-amber-950 ring-2 ring-amber-500/50 shadow-xs dark:bg-amber-900/60 dark:border-amber-400 dark:text-white',
                        iconBg: 'bg-amber-100 dark:bg-amber-900/80 text-amber-700 dark:text-amber-300'
                      },
                      'Admin Support': {
                        base: 'bg-[#F8FAFC] border-slate-200 text-slate-800 hover:bg-[#F1F5F9] hover:border-slate-300 dark:bg-slate-900/40 dark:border-slate-800 dark:text-slate-200 dark:hover:bg-slate-800/50',
                        active: 'bg-[#E2E8F0] border-slate-600 text-slate-950 ring-2 ring-slate-500/50 shadow-xs dark:bg-slate-800/80 dark:border-slate-400 dark:text-white',
                        iconBg: 'bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
                      },
                      'Contracts': {
                        base: 'bg-[#F5F3FF] border-indigo-200 text-indigo-950 hover:bg-[#EDE9FE] hover:border-indigo-300 dark:bg-indigo-950/40 dark:border-indigo-900 dark:text-indigo-100 dark:hover:bg-indigo-900/40',
                        active: 'bg-[#EDE9FE] border-indigo-600 text-indigo-950 ring-2 ring-indigo-500/50 shadow-xs dark:bg-indigo-900/60 dark:border-indigo-400 dark:text-white',
                        iconBg: 'bg-indigo-100 dark:bg-indigo-900/80 text-indigo-700 dark:text-indigo-300'
                      },
                      'Travel Desk': {
                        base: 'bg-[#F0FDF4] border-emerald-200 text-emerald-950 hover:bg-[#DCFCE7] hover:border-emerald-300 dark:bg-emerald-950/40 dark:border-emerald-900 dark:text-emerald-100 dark:hover:bg-emerald-900/40',
                        active: 'bg-[#DCFCE7] border-emerald-600 text-emerald-950 ring-2 ring-emerald-500/50 shadow-xs dark:bg-emerald-900/60 dark:border-emerald-400 dark:text-white',
                        iconBg: 'bg-emerald-100 dark:bg-emerald-900/80 text-emerald-700 dark:text-emerald-300'
                      }
                    };

                    const deptIcons: Record<string, React.ReactNode> = {
                      'IT Support': <Laptop className="w-3.5 h-3.5" />,
                      'HR Support': <Users className="w-3.5 h-3.5" />,
                      'Admin Support': <Building2 className="w-3.5 h-3.5" />,
                      'Finance Support': <Receipt className="w-3.5 h-3.5" />,
                      'Contracts': <FileText className="w-3.5 h-3.5" />,
                      'Travel Desk': <Plane className="w-3.5 h-3.5" />
                    };

                    const style = deptStyleMap[dept.name] || deptStyleMap['IT Support'];
                    const currentStyle = isSelected ? style.active : style.base;

                    return (
                      <button
                        key={dept.name}
                        type="button"
                        onClick={() => setSelectedDept(dept.name)}
                        className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${currentStyle}`}
                      >
                        <div className="flex items-center justify-between mb-1.5">
                          <span className={`p-1.5 rounded-lg ${style.iconBg}`}>
                            {deptIcons[dept.name] || <FileText className="w-3.5 h-3.5" />}
                          </span>
                          {isSelected && <span className="w-2 h-2 rounded-full bg-[#FF6B00]"></span>}
                        </div>
                        <div className="font-bold text-xs leading-tight">
                          {dept.name}
                        </div>
                        <div className="text-[10px] opacity-75 font-mono mt-1">SLA: {dept.slaTargetHours}h</div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Category & Priority Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                
                {/* Category */}
                <div>
                  <label className="block text-slate-800 dark:text-slate-200 font-bold mb-1.5">
                    Request Category <span className="text-red-500">*</span>
                  </label>
                  <select
                    value={selectedCategory}
                    onChange={e => setSelectedCategory(e.target.value)}
                    required
                    className="w-full p-2.5 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg text-slate-900 dark:text-white focus:outline-hidden focus:ring-1 focus:ring-[#FF6B00]"
                  >
                    {categories.map(cat => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Priority */}
                <div>
                  <label className="block text-slate-800 dark:text-slate-200 font-bold mb-1.5">
                    Priority Level <span className="text-red-500">*</span>
                  </label>
                  <div className="grid grid-cols-4 gap-1.5">
                    {(['Low', 'Medium', 'High', 'Critical'] as TicketPriority[]).map(p => {
                      const isSelected = priority === p;
                      const priorityColors = {
                        Low: 'text-slate-600 border-slate-200',
                        Medium: 'text-blue-600 border-blue-200',
                        High: 'text-amber-600 border-amber-200',
                        Critical: 'text-red-600 border-red-200'
                      };
                      return (
                        <button
                          key={p}
                          type="button"
                          onClick={() => setPriority(p)}
                          className={`py-2 px-1 text-center rounded-lg border font-semibold text-xs transition-all ${
                            isSelected
                              ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-900 shadow-xs'
                              : 'bg-slate-50 dark:bg-slate-900 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                          }`}
                        >
                          {p}
                        </button>
                      );
                    })}
                  </div>
                </div>

              </div>

              {/* Subject */}
              <div>
                <label className="block text-slate-800 dark:text-slate-200 font-bold mb-1.5">
                  Subject / Summary <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={subject}
                  onChange={e => setSubject(e.target.value)}
                  placeholder="e.g. AutoCAD 2026 crash during central model synchronization"
                  required
                  className="w-full p-2.5 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-hidden focus:ring-1 focus:ring-[#FF6B00]"
                />
              </div>

              {/* Description */}
              <div>
                <label className="block text-slate-800 dark:text-slate-200 font-bold mb-1.5">
                  Detailed Description <span className="text-red-500">*</span>
                </label>
                <textarea
                  rows={4}
                  value={description}
                  onChange={e => setDescription(e.target.value)}
                  placeholder="Please provide details, error messages, project code, or urgency context..."
                  required
                  className="w-full p-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-hidden focus:ring-1 focus:ring-[#FF6B00]"
                />
              </div>

              {/* Attachment Upload Simulator */}
              <div>
                <label className="block text-slate-800 dark:text-slate-200 font-bold mb-1.5">
                  Attachments (Blueprints, Error Screenshots, Invoices)
                </label>
                
                <div className="border-2 border-dashed border-slate-200 dark:border-slate-700 rounded-xl p-5 text-center hover:border-[#FF6B00] dark:hover:border-[#FF6B00] transition-colors bg-slate-50/50 dark:bg-slate-900/30">
                  <UploadCloud className="w-8 h-8 text-slate-400 mx-auto mb-2" />
                  <p className="text-xs text-slate-600 dark:text-slate-300">
                    <label className="text-[#FF6B00] font-semibold cursor-pointer hover:underline">
                      Click to browse files
                      <input
                        type="file"
                        multiple
                        onChange={handleFileUpload}
                        className="hidden"
                      />
                    </label>{' '}
                    or drag & drop
                  </p>
                  <p className="text-[10px] text-slate-400 mt-1">
                    PDF, PNG, JPG, DWG, TXT, LOG up to 25 MB
                  </p>
                </div>

                {/* Uploaded attachments list */}
                {attachments.length > 0 && (
                  <div className="mt-3 space-y-1.5">
                    {attachments.map(att => (
                      <div
                        key={att.id}
                        className="flex items-center justify-between p-2 rounded-lg bg-slate-100 dark:bg-slate-800 text-xs"
                      >
                        <div className="flex items-center gap-2 truncate pr-2">
                          <FileText className="w-4 h-4 text-[#FF6B00] shrink-0" />
                          <span className="font-medium text-slate-800 dark:text-slate-200 truncate">{att.name}</span>
                          <span className="text-[10px] font-mono text-slate-400">({att.size})</span>
                        </div>
                        <button
                          type="button"
                          onClick={() => handleRemoveAttachment(att.id)}
                          className="p-1 text-slate-400 hover:text-red-500 rounded"
                        >
                          <X className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Submit Buttons */}
              <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
                <div className="text-[11px] text-slate-400 flex items-center gap-1.5">
                  <Info className="w-3.5 h-3.5" />
                  <span>Will generate unique ID: ING-2026-XXXXX</span>
                </div>

                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={onCancel}
                    className="px-4 py-2 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors font-semibold text-xs"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="flex items-center gap-2 px-6 py-2 bg-[#FF6B00] hover:bg-[#e05e00] text-white font-bold rounded-lg transition-all shadow-xs disabled:opacity-50"
                  >
                    {isSubmitting ? (
                      <span>Generating Ticket...</span>
                    ) : (
                      <>
                        <span>Submit Request</span>
                        <ArrowRight className="w-4 h-4" />
                      </>
                    )}
                  </button>
                </div>
              </div>

            </form>
          </div>

          {/* Right Sidebar: Knowledge Base Deflection Panel */}
          <div className="space-y-4">
            
            {/* Suggested Solutions Callout */}
            <div className="bg-white dark:bg-[#1E262B] p-5 rounded-xl border border-slate-200 dark:border-slate-800 shadow-xs space-y-3">
              <div className="flex items-center gap-2 text-amber-600 dark:text-amber-400">
                <Lightbulb className="w-4 h-4" />
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-900 dark:text-white">
                  Suggested Solutions
                </h3>
              </div>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed">
                Before raising a ticket, see if your answer is already in the Ingrain Knowledge Base:
              </p>

              {suggestedArticles.length > 0 ? (
                <div className="space-y-2 pt-1">
                  {suggestedArticles.map(art => (
                    <div
                      key={art.id}
                      onClick={() => onNavigateToArticle(art.id)}
                      className="p-2.5 rounded-lg bg-slate-50 dark:bg-slate-900/60 hover:bg-orange-50/50 dark:hover:bg-orange-950/20 border border-slate-200/80 dark:border-slate-800 hover:border-[#FF6B00] cursor-pointer transition-all group"
                    >
                      <div className="text-[10px] font-semibold text-[#FF6B00]">
                        {art.category}
                      </div>
                      <div className="text-xs font-semibold text-slate-900 dark:text-white group-hover:text-[#FF6B00] line-clamp-1 mt-0.5">
                        {art.title}
                      </div>
                      <div className="text-[11px] text-slate-500 dark:text-slate-400 line-clamp-1 mt-0.5">
                        {art.excerpt}
                      </div>
                      <div className="mt-1 flex items-center justify-between text-[10px] text-slate-400 font-mono">
                        <span>{art.readTimeMinutes} min read</span>
                        <span className="text-[#FF6B00] font-semibold flex items-center gap-0.5">
                          Read Solution →
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="p-4 rounded-lg bg-slate-50 dark:bg-slate-900/40 text-center text-slate-400 text-xs">
                  Type your subject or category to surface instant architectural guides and IT steps.
                </div>
              )}
            </div>

            {/* Department Lead & SLA Notice */}
            <div className="bg-slate-50 dark:bg-slate-900/40 p-4 rounded-xl border border-slate-200 dark:border-slate-800 text-xs space-y-2">
              <div className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                Routing Destination
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-600 dark:text-slate-300">Department:</span>
                <span className="font-semibold text-slate-900 dark:text-white">{selectedDept}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-600 dark:text-slate-300">Assigned Lead:</span>
                <span className="font-semibold text-slate-900 dark:text-white">{currentDeptObj?.leadAgent}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-600 dark:text-slate-300">Target SLA Response:</span>
                <span className="font-mono font-semibold text-emerald-600">{currentDeptObj?.slaTargetHours} Hours</span>
              </div>
            </div>

          </div>

        </div>
      )}

    </div>
  );
};
