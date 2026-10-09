import React, { useState } from 'react';
import { useHelpDesk } from '../context/HelpDeskContext';
import { DepartmentType, TicketStatus } from '../types';
import { 
  Laptop, 
  Users, 
  Building2, 
  Receipt, 
  FileText,
  Plane,
  Compass, 
  Clock, 
  AlertCircle, 
  CheckCircle2, 
  UserCheck, 
  ArrowRight, 
  Filter, 
  Search,
  ExternalLink,
  ShieldAlert
} from 'lucide-react';

interface DepartmentDashboardProps {
  onSelectTicket: (ticketId: string) => void;
  onRaiseTicket: () => void;
}

export const DepartmentDashboard: React.FC<DepartmentDashboardProps> = ({
  onSelectTicket,
  onRaiseTicket
}) => {
  const { 
    currentUser, 
    departments, 
    tickets, 
    users, 
    updateTicketStatus, 
    assignTicket 
  } = useHelpDesk();

  // Determine authorized department for agent
  const isSuperAdmin = currentUser?.role === 'Super Admin';
  const agentRoleDeptMap: Record<string, DepartmentType> = {
    'IT Support Agent': 'IT Support',
    'HR Support Agent': 'HR Support',
    'Admin Support Agent': 'Admin Support',
    'Finance Support Agent': 'Finance Support',
    'Contracts Support Agent': 'Contracts',
    'Travel Desk Agent': 'Travel Desk'
  };

  const forcedDept = currentUser?.role ? agentRoleDeptMap[currentUser.role] : undefined;
  const initialDept = forcedDept || 'IT Support';

  const [activeDept, setActiveDept] = useState<DepartmentType>(initialDept);
  const [activeQueueTab, setActiveQueueTab] = useState<'all' | 'unassigned' | 'in-progress' | 'waiting' | 'resolved'>('all');
  const [searchFilter, setSearchFilter] = useState('');

  if (currentUser?.role === 'Employee') {
    return (
      <div className="bg-white dark:bg-[#1E262B] p-10 rounded-2xl border border-slate-200 dark:border-slate-800 text-center space-y-3 max-w-md mx-auto my-12 shadow-sm">
        <h3 className="text-sm font-bold text-slate-800 dark:text-slate-200">
          Department Queue Access Required
        </h3>
        <p className="text-xs text-slate-500">
          As an employee, your requests are tracked under &apos;My Requests&apos;. Department triage queues are reserved for support agents.
        </p>
      </div>
    );
  }

  const deptInfo = departments.find(d => d.name === activeDept);
  const deptTickets = tickets.filter(t => t.department === activeDept);

  // Department-specific metrics
  const unassignedCount = deptTickets.filter(t => !t.assignedTo || t.status === 'New').length;
  const inProgressCount = deptTickets.filter(t => t.status === 'In Progress').length;
  const waitingCount = deptTickets.filter(t => t.status === 'Waiting for Employee').length;
  const resolvedCount = deptTickets.filter(t => ['Resolved', 'Closed'].includes(t.status)).length;
  const criticalCount = deptTickets.filter(t => t.priority === 'Critical' && !['Resolved', 'Closed'].includes(t.status)).length;

  // Filter queue by tab
  const queueTickets = deptTickets.filter(t => {
    if (searchFilter.trim()) {
      const q = searchFilter.toLowerCase();
      if (!t.id.toLowerCase().includes(q) && !t.subject.toLowerCase().includes(q) && !t.employeeName.toLowerCase().includes(q)) {
        return false;
      }
    }

    if (activeQueueTab === 'unassigned') return !t.assignedTo || t.status === 'New';
    if (activeQueueTab === 'in-progress') return t.status === 'In Progress';
    if (activeQueueTab === 'waiting') return t.status === 'Waiting for Employee';
    if (activeQueueTab === 'resolved') return ['Resolved', 'Closed'].includes(t.status);
    return true;
  });

  const departmentIcons: Record<string, React.ReactNode> = {
    'IT Support': <Laptop className="w-4 h-4" />,
    'HR Support': <Users className="w-4 h-4" />,
    'Admin Support': <Building2 className="w-4 h-4" />,
    'Finance Support': <Receipt className="w-4 h-4" />,
    'Contracts': <FileText className="w-4 h-4" />,
    'Travel Desk': <Plane className="w-4 h-4" />
  };

  const currentDeptAgents = users.filter(u => (u.role.includes('Agent') || u.role === 'Super Admin') && (u.department === activeDept || isSuperAdmin));

  return (
    <div className="space-y-6 animate-in fade-in duration-150">
      
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold text-[#FF6B00] uppercase tracking-wider">
              Department Operations
            </span>
            <span className="text-slate-400">·</span>
            <span className="text-xs text-slate-500 font-mono">
              SLA Target: {deptInfo?.slaTargetHours} Hours
            </span>
          </div>
          <h1 className="text-xl sm:text-2xl font-bold text-[#263238] dark:text-white tracking-tight mt-0.5">
            {activeDept} Queue & Triage
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            Manage incoming employee requests, status transitions, agent workloads, and SLA compliance.
          </p>
        </div>

        {/* Department Switcher Tabs (Super Admin can switch, Agent sees assigned department) */}
        {isSuperAdmin ? (
          <div className="flex items-center gap-1.5 p-1 bg-slate-100 dark:bg-slate-900 rounded-xl overflow-x-auto text-xs">
            {departments.map(dept => {
              const isSelected = activeDept === dept.name;
              const count = tickets.filter(t => t.department === dept.name && !['Resolved', 'Closed'].includes(t.status)).length;
              return (
                <button
                  key={dept.name}
                  onClick={() => setActiveDept(dept.name)}
                  className={`flex items-center gap-2 px-3 py-1.5 rounded-lg font-semibold transition-all whitespace-nowrap ${
                    isSelected
                      ? 'bg-white dark:bg-slate-800 text-[#FF6B00] shadow-xs'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  {departmentIcons[dept.name]}
                  <span>{dept.name.replace(' Support', '')}</span>
                  {count > 0 && (
                    <span className={`text-[10px] font-mono px-1.5 py-0.2 rounded-full ${
                      isSelected ? 'bg-[#FF6B00]/10 text-[#FF6B00]' : 'bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-300'
                    }`}>
                      {count}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        ) : (
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-xs font-semibold text-slate-800 dark:text-slate-200">
            {departmentIcons[activeDept]}
            <span>{activeDept} Authorized Queue</span>
          </div>
        )}
      </div>

      {/* METRIC COUNTERS */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
        
        {/* Unassigned / New */}
        <div 
          onClick={() => setActiveQueueTab('unassigned')}
          className={`p-4 rounded-xl border cursor-pointer transition-all ${
            activeQueueTab === 'unassigned'
              ? 'border-[#FF6B00] bg-[#FF6B00]/5 dark:bg-[#FF6B00]/10'
              : 'bg-white dark:bg-[#1E262B] border-slate-200 dark:border-slate-800 hover:border-slate-300'
          }`}
        >
          <div className="flex items-center justify-between text-slate-400 mb-1">
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
              Needs Triage
            </span>
            <AlertCircle className="w-4 h-4 text-orange-500" />
          </div>
          <div className="text-2xl font-extrabold text-slate-900 dark:text-white font-mono tabular-nums">
            {unassignedCount}
          </div>
          <span className="text-[11px] text-slate-400 mt-1 block">New or unassigned requests</span>
        </div>

        {/* In Progress */}
        <div 
          onClick={() => setActiveQueueTab('in-progress')}
          className={`p-4 rounded-xl border cursor-pointer transition-all ${
            activeQueueTab === 'in-progress'
              ? 'border-blue-500 bg-blue-50/50 dark:bg-blue-950/20'
              : 'bg-white dark:bg-[#1E262B] border-slate-200 dark:border-slate-800 hover:border-slate-300'
          }`}
        >
          <div className="flex items-center justify-between text-slate-400 mb-1">
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
              In Progress
            </span>
            <Clock className="w-4 h-4 text-blue-500" />
          </div>
          <div className="text-2xl font-extrabold text-slate-900 dark:text-white font-mono tabular-nums">
            {inProgressCount}
          </div>
          <span className="text-[11px] text-slate-400 mt-1 block">Actively handled by team</span>
        </div>

        {/* Waiting for Employee */}
        <div 
          onClick={() => setActiveQueueTab('waiting')}
          className={`p-4 rounded-xl border cursor-pointer transition-all ${
            activeQueueTab === 'waiting'
              ? 'border-amber-500 bg-amber-50/50 dark:bg-amber-950/20'
              : 'bg-white dark:bg-[#1E262B] border-slate-200 dark:border-slate-800 hover:border-slate-300'
          }`}
        >
          <div className="flex items-center justify-between text-slate-400 mb-1">
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
              Pending Requester
            </span>
            <Users className="w-4 h-4 text-amber-500" />
          </div>
          <div className="text-2xl font-extrabold text-slate-900 dark:text-white font-mono tabular-nums">
            {waitingCount}
          </div>
          <span className="text-[11px] text-slate-400 mt-1 block">Awaiting employee response</span>
        </div>

        {/* Critical SLA */}
        <div 
          onClick={() => setActiveQueueTab('all')}
          className="p-4 rounded-xl bg-white dark:bg-[#1E262B] border border-slate-200 dark:border-slate-800 shadow-xs"
        >
          <div className="flex items-center justify-between text-slate-400 mb-1">
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
              Critical Urgency
            </span>
            <ShieldAlert className="w-4 h-4 text-red-500" />
          </div>
          <div className="text-2xl font-extrabold text-red-600 font-mono tabular-nums">
            {criticalCount}
          </div>
          <span className="text-[11px] text-slate-400 mt-1 block">Active critical priority items</span>
        </div>

      </div>

      {/* QUEUE CONTROLS & TABLE */}
      <div className="bg-white dark:bg-[#1E262B] rounded-xl border border-slate-200 dark:border-slate-800 shadow-xs overflow-hidden">
        
        {/* Sub-header Filter bar */}
        <div className="p-4 border-b border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          
          {/* Segmented Queue View Tabs */}
          <div className="flex items-center gap-1 bg-slate-100 dark:bg-slate-900 p-0.5 rounded-lg text-xs font-semibold overflow-x-auto">
            {[
              { id: 'all', label: `All Queue (${deptTickets.length})` },
              { id: 'unassigned', label: `Unassigned (${unassignedCount})` },
              { id: 'in-progress', label: `In Progress (${inProgressCount})` },
              { id: 'waiting', label: `Waiting on Employee (${waitingCount})` },
              { id: 'resolved', label: `Resolved (${resolvedCount})` }
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveQueueTab(tab.id as any)}
                className={`px-3 py-1.5 rounded-md whitespace-nowrap transition-colors ${
                  activeQueueTab === tab.id
                    ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-white shadow-xs font-bold'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Quick search input */}
          <div className="relative max-w-xs w-full">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
            <input
              type="text"
              value={searchFilter}
              onChange={e => setSearchFilter(e.target.value)}
              placeholder="Search active department queue..."
              className="w-full pl-9 pr-3 py-1.5 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg text-xs text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-hidden"
            />
          </div>

        </div>

        {/* Department Tickets Grid */}
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 dark:bg-slate-900/60 border-b border-slate-200 dark:border-slate-800 text-[11px] font-bold text-slate-400 uppercase tracking-wider">
              <tr>
                <th className="py-3 px-4">Ticket</th>
                <th className="py-3 px-4">Subject</th>
                <th className="py-3 px-4">Requester</th>
                <th className="py-3 px-4">Priority</th>
                <th className="py-3 px-4">Status & Quick Action</th>
                <th className="py-3 px-4">Assignee</th>
                <th className="py-3 px-4 text-right">Age</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800/60">
              {queueTickets.length === 0 ? (
                <tr>
                  <td colSpan={7} className="py-12 text-center text-slate-400">
                    No tickets found in this department queue tab.
                  </td>
                </tr>
              ) : (
                queueTickets.map(ticket => (
                  <tr
                    key={ticket.id}
                    className="hover:bg-slate-50 dark:hover:bg-slate-800/40 transition-colors"
                  >
                    {/* Ticket ID */}
                    <td 
                      onClick={() => onSelectTicket(ticket.id)}
                      className="py-3.5 px-4 font-mono font-bold text-[#FF6B00] cursor-pointer hover:underline whitespace-nowrap"
                    >
                      {ticket.id}
                    </td>

                    {/* Subject & Category */}
                    <td 
                      onClick={() => onSelectTicket(ticket.id)}
                      className="py-3.5 px-4 cursor-pointer max-w-xs"
                    >
                      <div className="font-semibold text-slate-900 dark:text-white truncate">
                        {ticket.subject}
                      </div>
                      <div className="text-[11px] text-slate-400">
                        {ticket.category}
                      </div>
                    </td>

                    {/* Requester */}
                    <td className="py-3.5 px-4 whitespace-nowrap">
                      <div className="font-medium text-slate-800 dark:text-slate-200">
                        {ticket.employeeName}
                      </div>
                      <div className="text-[10px] font-mono text-slate-400">
                        {ticket.employeeCode}
                      </div>
                    </td>

                    {/* Priority */}
                    <td className="py-3.5 px-4 whitespace-nowrap">
                      <span className={`font-semibold text-xs ${
                        ticket.priority === 'Critical' ? 'text-red-600' :
                        ticket.priority === 'High' ? 'text-amber-600' :
                        ticket.priority === 'Medium' ? 'text-blue-600' : 'text-slate-500'
                      }`}>
                        {ticket.priority}
                      </span>
                    </td>

                    {/* Status & Fast Transition Dropdown */}
                    <td className="py-3.5 px-4 whitespace-nowrap">
                      <select
                        value={ticket.status}
                        onChange={e => updateTicketStatus(ticket.id, e.target.value as TicketStatus)}
                        className="py-1 px-2 text-xs font-semibold rounded-md border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-white focus:outline-hidden focus:ring-1 focus:ring-[#FF6B00]"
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
                    </td>

                    {/* Assignee Selector */}
                    <td className="py-3.5 px-4 whitespace-nowrap">
                      <select
                        value={ticket.assignedTo?.id || ''}
                        onChange={e => assignTicket(ticket.id, e.target.value)}
                        className="py-1 px-2 text-xs rounded-md border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-slate-700 dark:text-slate-300 focus:outline-hidden"
                      >
                        <option value="">Unassigned</option>
                        {users.filter(u => (u.role.includes('Agent') || u.role === 'Super Admin') && (u.department === activeDept || isSuperAdmin)).map(ag => (
                          <option key={ag.id} value={ag.id}>
                            {ag.name}
                          </option>
                        ))}
                      </select>
                    </td>

                    {/* Age / Link */}
                    <td className="py-3.5 px-4 whitespace-nowrap text-right font-mono text-[11px] text-slate-400">
                      <button
                        onClick={() => onSelectTicket(ticket.id)}
                        className="p-1 hover:text-[#FF6B00] rounded transition-colors"
                        title="View Full Ticket"
                      >
                        <ExternalLink className="w-4 h-4 inline" />
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

      </div>

    </div>
  );
};
