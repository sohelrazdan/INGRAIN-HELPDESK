import React, { useState } from 'react';
import { useHelpDesk } from '../context/HelpDeskContext';
import { TicketStatus, TicketPriority, DepartmentType } from '../types';
import { 
  Search, 
  Filter, 
  ArrowUpDown, 
  Plus, 
  Clock, 
  FileText, 
  ChevronRight, 
  AlertCircle,
  CheckCircle2,
  SlidersHorizontal,
  LayoutList,
  LayoutGrid
} from 'lucide-react';

interface MyTicketsPageProps {
  onSelectTicket: (ticketId: string) => void;
  onRaiseTicket: () => void;
}

export const MyTicketsPage: React.FC<MyTicketsPageProps> = ({
  onSelectTicket,
  onRaiseTicket
}) => {
  const { tickets, accessibleTickets, currentUser, departments } = useHelpDesk();

  if (!currentUser) return null;

  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('All');
  const [departmentFilter, setDepartmentFilter] = useState<string>('All');
  const [priorityFilter, setPriorityFilter] = useState<string>('All');
  const [viewMode, setViewMode] = useState<'table' | 'cards'>('table');

  // Filter scoped based on Role-Based Access Control
  const baseTickets = accessibleTickets;

  const filteredTickets = baseTickets.filter(ticket => {
    // Search filter
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const match = 
        ticket.id.toLowerCase().includes(q) ||
        ticket.subject.toLowerCase().includes(q) ||
        ticket.category.toLowerCase().includes(q) ||
        ticket.employeeName.toLowerCase().includes(q) ||
        ticket.department.toLowerCase().includes(q);
      if (!match) return false;
    }

    // Status filter
    if (statusFilter !== 'All') {
      if (statusFilter === 'Active' && ['Resolved', 'Closed'].includes(ticket.status)) return false;
      if (statusFilter === 'Resolved' && !['Resolved', 'Closed'].includes(ticket.status)) return false;
      if (statusFilter !== 'Active' && statusFilter !== 'Resolved' && ticket.status !== statusFilter) return false;
    }

    // Department filter
    if (departmentFilter !== 'All' && ticket.department !== departmentFilter) {
      return false;
    }

    // Priority filter
    if (priorityFilter !== 'All' && ticket.priority !== priorityFilter) {
      return false;
    }

    return true;
  });

  return (
    <div className="space-y-6 animate-in fade-in duration-150">
      
      {/* Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-4">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-[#263238] dark:text-white tracking-tight">
            {currentUser.role === 'Employee' ? 'My Support Requests' : 'Central Ticket Registry'}
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            {currentUser.role === 'Employee'
              ? 'Track real-time status, agent responses, and resolution history.'
              : 'Enterprise queue monitoring across IT, HR, Admin, and Finance support departments.'}
          </p>
        </div>

        <div className="flex items-center gap-2 self-start sm:self-center">
          <div className="flex items-center bg-slate-100 dark:bg-slate-800 p-0.5 rounded-lg border border-slate-200 dark:border-slate-700">
            <button
              onClick={() => setViewMode('table')}
              className={`p-1.5 rounded-md ${viewMode === 'table' ? 'bg-white dark:bg-slate-900 text-[#FF6B00] shadow-xs' : 'text-slate-400'}`}
              title="Table View"
            >
              <LayoutList className="w-4 h-4" />
            </button>
            <button
              onClick={() => setViewMode('cards')}
              className={`p-1.5 rounded-md ${viewMode === 'cards' ? 'bg-white dark:bg-slate-900 text-[#FF6B00] shadow-xs' : 'text-slate-400'}`}
              title="Card View"
            >
              <LayoutGrid className="w-4 h-4" />
            </button>
          </div>

          <button
            onClick={onRaiseTicket}
            className="flex items-center gap-1.5 px-3.5 py-2 bg-[#FF6B00] hover:bg-[#e05e00] text-white text-xs font-semibold rounded-lg transition-colors shadow-xs"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Raise Ticket</span>
          </button>
        </div>
      </div>

      {/* Filters & Search Row */}
      <div className="bg-white dark:bg-[#1E262B] p-4 rounded-xl border border-slate-200 dark:border-slate-800 shadow-xs space-y-3">
        
        {/* Top filter line: Search input + Status Tabs */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
          
          {/* Search Input */}
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
            <input
              type="text"
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              placeholder="Search by ticket ID, subject, requester, category..."
              className="w-full pl-9 pr-3 py-1.5 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg text-xs text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-hidden focus:ring-1 focus:ring-[#FF6B00]"
            />
          </div>

          {/* Status Tabs (Segmented interactive buttons - adhering to design guidelines) */}
          <div className="flex items-center gap-1 p-1 bg-slate-100 dark:bg-slate-900 rounded-lg overflow-x-auto text-xs">
            {['All', 'Active', 'Waiting for Employee', 'Waiting for Vendor', 'On Hold', 'Resolved'].map(tab => (
              <button
                key={tab}
                onClick={() => setStatusFilter(tab)}
                className={`px-3 py-1 text-xs font-semibold rounded-md whitespace-nowrap transition-colors ${
                  statusFilter === tab
                    ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-white shadow-xs'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

        </div>

        {/* Secondary Dropdown filters: Department & Priority */}
        <div className="flex flex-wrap items-center gap-3 pt-2 border-t border-slate-100 dark:border-slate-800 text-xs">
          
          <div className="flex items-center gap-2">
            <span className="text-slate-400 font-medium">Department:</span>
            <select
              value={departmentFilter}
              onChange={e => setDepartmentFilter(e.target.value)}
              className="p-1.5 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-md text-slate-800 dark:text-slate-200 text-xs focus:outline-hidden"
            >
              <option value="All">All Departments</option>
              {departments.map(d => (
                <option key={d.name} value={d.name}>{d.name}</option>
              ))}
            </select>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-slate-400 font-medium">Priority:</span>
            <select
              value={priorityFilter}
              onChange={e => setPriorityFilter(e.target.value)}
              className="p-1.5 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-md text-slate-800 dark:text-slate-200 text-xs focus:outline-hidden"
            >
              <option value="All">All Priorities</option>
              <option value="Critical">Critical</option>
              <option value="High">High</option>
              <option value="Medium">Medium</option>
              <option value="Low">Low</option>
            </select>
          </div>

          {(statusFilter !== 'All' || departmentFilter !== 'All' || priorityFilter !== 'All' || searchQuery) && (
            <button
              onClick={() => {
                setStatusFilter('All');
                setDepartmentFilter('All');
                setPriorityFilter('All');
                setSearchQuery('');
              }}
              className="text-xs text-[#FF6B00] hover:underline font-semibold ml-auto"
            >
              Clear Filters
            </button>
          )}

        </div>

      </div>

      {/* Main Results Table or Cards */}
      {filteredTickets.length === 0 ? (
        <div className="bg-white dark:bg-[#1E262B] rounded-xl p-12 text-center border border-slate-200 dark:border-slate-800 space-y-3">
          <FileText className="w-10 h-10 text-slate-300 dark:text-slate-600 mx-auto" />
          <h3 className="text-sm font-bold text-slate-800 dark:text-slate-200">
            No matching tickets found
          </h3>
          <p className="text-xs text-slate-400 max-w-sm mx-auto">
            Try adjusting your search terms or filters to locate historical tickets.
          </p>
          <button
            onClick={onRaiseTicket}
            className="px-4 py-2 bg-[#FF6B00] text-white text-xs font-semibold rounded-lg hover:bg-[#e05e00] transition-colors"
          >
            Create New Request
          </button>
        </div>
      ) : viewMode === 'table' ? (
        
        /* High-Density Data Grid (adhering to saas-dashboard guidelines) */
        <div className="bg-white dark:bg-[#1E262B] rounded-xl border border-slate-200 dark:border-slate-800 shadow-xs overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 dark:bg-slate-900/60 border-b border-slate-200 dark:border-slate-800 text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                <tr>
                  <th className="py-3 px-4">Ticket ID</th>
                  <th className="py-3 px-4">Subject</th>
                  <th className="py-3 px-4">Department</th>
                  <th className="py-3 px-4">Category</th>
                  <th className="py-3 px-4">Priority</th>
                  <th className="py-3 px-4">Status</th>
                  <th className="py-3 px-4">Requester</th>
                  <th className="py-3 px-4 text-right">Created</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800/60">
                {filteredTickets.map(t => (
                  <tr
                    key={t.id}
                    onClick={() => onSelectTicket(t.id)}
                    className="hover:bg-slate-50 dark:hover:bg-slate-800/40 cursor-pointer transition-colors group"
                  >
                    <td className="py-3.5 px-4 font-mono font-bold text-[#FF6B00] whitespace-nowrap">
                      {t.id}
                    </td>
                    <td className="py-3.5 px-4 max-w-xs">
                      <div className="font-semibold text-slate-900 dark:text-white group-hover:text-[#FF6B00] transition-colors truncate">
                        {t.subject}
                      </div>
                      <div className="text-[11px] text-slate-400 truncate">
                        {t.description}
                      </div>
                    </td>
                    <td className="py-3.5 px-4 whitespace-nowrap text-slate-700 dark:text-slate-300 font-medium">
                      {t.department}
                    </td>
                    <td className="py-3.5 px-4 whitespace-nowrap text-slate-500 dark:text-slate-400">
                      {t.category}
                    </td>
                    <td className="py-3.5 px-4 whitespace-nowrap">
                      <span className={`font-semibold text-xs ${
                        t.priority === 'Critical' ? 'text-red-600' :
                        t.priority === 'High' ? 'text-amber-600' :
                        t.priority === 'Medium' ? 'text-blue-600' : 'text-slate-500'
                      }`}>
                        {t.priority}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 whitespace-nowrap">
                      <span className={`text-[10px] font-semibold px-2 py-0.5 rounded capitalize ${
                        t.status === 'Resolved' ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-300' :
                        t.status === 'In Progress' ? 'bg-blue-50 text-blue-700 dark:bg-blue-950/40 dark:text-blue-300' :
                        t.status === 'Waiting for Employee' ? 'bg-amber-50 text-amber-700 dark:bg-amber-950/40 dark:text-amber-300' :
                        t.status === 'Waiting for Vendor' ? 'bg-purple-50 text-purple-700 dark:bg-purple-950/40 dark:text-purple-300' :
                        t.status === 'On Hold' ? 'bg-orange-50 text-orange-700 dark:bg-orange-950/40 dark:text-orange-300' :
                        t.status === 'Reopened' ? 'bg-rose-50 text-rose-700 dark:bg-rose-950/40 dark:text-rose-300' :
                        t.status === 'New' ? 'bg-sky-50 text-sky-700 dark:bg-sky-950/40 dark:text-sky-300' :
                        t.status === 'Assigned' ? 'bg-indigo-50 text-indigo-700 dark:bg-indigo-950/40 dark:text-indigo-300' :
                        'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300'
                      }`}>
                        {t.status}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 whitespace-nowrap text-slate-600 dark:text-slate-300">
                      {t.employeeName}
                    </td>
                    <td className="py-3.5 px-4 whitespace-nowrap text-right font-mono text-[11px] text-slate-400">
                      {new Date(t.createdAt).toLocaleDateString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        /* Card Grid View */
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredTickets.map(t => (
            <div
              key={t.id}
              onClick={() => onSelectTicket(t.id)}
              className="bg-white dark:bg-[#1E262B] p-5 rounded-xl border border-slate-200 dark:border-slate-800 hover:border-[#FF6B00] dark:hover:border-[#FF6B00] cursor-pointer transition-all shadow-xs group flex flex-col justify-between"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-mono font-bold text-[#FF6B00]">{t.id}</span>
                  <span className={`text-[10px] font-semibold px-2 py-0.5 rounded capitalize ${
                    t.status === 'Resolved' ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-300' :
                    t.status === 'In Progress' ? 'bg-blue-50 text-blue-700 dark:bg-blue-950/40 dark:text-blue-300' :
                    t.status === 'Waiting for Employee' ? 'bg-amber-50 text-amber-700 dark:bg-amber-950/40 dark:text-amber-300' :
                    t.status === 'Waiting for Vendor' ? 'bg-purple-50 text-purple-700 dark:bg-purple-950/40 dark:text-purple-300' :
                    t.status === 'On Hold' ? 'bg-orange-50 text-orange-700 dark:bg-orange-950/40 dark:text-orange-300' :
                    t.status === 'Reopened' ? 'bg-rose-50 text-rose-700 dark:bg-rose-950/40 dark:text-rose-300' :
                    t.status === 'New' ? 'bg-sky-50 text-sky-700 dark:bg-sky-950/40 dark:text-sky-300' :
                    t.status === 'Assigned' ? 'bg-indigo-50 text-indigo-700 dark:bg-indigo-950/40 dark:text-indigo-300' :
                    'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300'
                  }`}>
                    {t.status}
                  </span>
                </div>

                <h3 className="text-xs font-bold text-slate-900 dark:text-white group-hover:text-[#FF6B00] transition-colors line-clamp-2">
                  {t.subject}
                </h3>

                <p className="text-[11px] text-slate-500 dark:text-slate-400 line-clamp-2">
                  {t.description}
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 text-[11px] space-y-1">
                <div className="flex items-center justify-between text-slate-500">
                  <span>{t.department}</span>
                  <span>{t.category}</span>
                </div>
                <div className="flex items-center justify-between pt-1">
                  <span className={`font-semibold ${
                    t.priority === 'Critical' ? 'text-red-600' :
                    t.priority === 'High' ? 'text-amber-600' : 'text-slate-600 dark:text-slate-400'
                  }`}>
                    {t.priority} Priority
                  </span>
                  <span className="font-mono text-slate-400">
                    {new Date(t.createdAt).toLocaleDateString()}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

    </div>
  );
};
