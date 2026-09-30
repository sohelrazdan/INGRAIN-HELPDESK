import React, { useState } from 'react';
import { useHelpDesk } from '../context/HelpDeskContext';
import { DepartmentType, UserRole, User } from '../types';
import { 
  Users, 
  Building2, 
  Settings, 
  Download, 
  RotateCcw, 
  Plus, 
  Trash2, 
  Check, 
  Clock, 
  ShieldCheck, 
  Mail, 
  Layers,
  Save
} from 'lucide-react';

export const AdminSettingsPage: React.FC = () => {
  const { 
    users, 
    departments, 
    systemSettings, 
    updateSystemSettings, 
    addUser, 
    deleteUser, 
    addCategoryToDepartment, 
    updateDepartmentSla, 
    exportData, 
    resetAllData 
  } = useHelpDesk();

  const [activeTab, setActiveTab] = useState<'users' | 'departments' | 'settings' | 'data'>('users');
  
  // Add User Form State
  const [showAddUserModal, setShowAddUserModal] = useState(false);
  const [newUserName, setNewUserName] = useState('');
  const [newUserEmail, setNewUserEmail] = useState('');
  const [newUserRole, setNewUserRole] = useState<UserRole>('employee');
  const [newUserDept, setNewUserDept] = useState<DepartmentType | 'Architecture'>('Architecture');
  const [newUserCode, setNewUserCode] = useState('');
  const [newUserDesignation, setNewUserDesignation] = useState('');

  // Add Category State
  const [selectedDeptForCat, setSelectedDeptForCat] = useState<DepartmentType>('IT Support');
  const [newCatName, setNewCatName] = useState('');
  const [saveSuccessNotice, setSaveSuccessNotice] = useState(false);

  const handleCreateUser = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newUserName.trim() || !newUserEmail.trim()) return;

    addUser({
      name: newUserName,
      email: newUserEmail,
      role: newUserRole,
      department: newUserDept,
      employeeCode: newUserCode || `ING-EMP-${Math.floor(100 + Math.random() * 900)}`,
      designation: newUserDesignation || 'Architectural Specialist'
    });

    setShowAddUserModal(false);
    setNewUserName('');
    setNewUserEmail('');
    setNewUserCode('');
    setNewUserDesignation('');
  };

  const handleAddCategory = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCatName.trim()) return;
    addCategoryToDepartment(selectedDeptForCat, newCatName.trim());
    setNewCatName('');
    setSaveSuccessNotice(true);
    setTimeout(() => setSaveSuccessNotice(false), 2000);
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-150">
      
      {/* Top Header */}
      <div className="border-b border-slate-200 dark:border-slate-800 pb-4">
        <div className="flex items-center gap-2">
          <span className="text-xs font-bold text-[#FF6B00] uppercase tracking-wider">
            System Administration
          </span>
          <span className="text-slate-400">·</span>
          <span className="text-xs text-slate-500 font-mono">Platform Configuration</span>
        </div>
        <h1 className="text-xl sm:text-2xl font-bold text-[#263238] dark:text-white tracking-tight mt-0.5">
          Admin Controls & Settings
        </h1>
        <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
          Manage employee directories, support departments, request categories, and SLA routing rules.
        </p>
      </div>

      {/* Segmented Admin Navigation Tabs */}
      <div className="flex items-center gap-1.5 p-1 bg-slate-100 dark:bg-slate-900 rounded-xl overflow-x-auto text-xs font-semibold">
        <button
          onClick={() => setActiveTab('users')}
          className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-colors whitespace-nowrap ${
            activeTab === 'users'
              ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-white shadow-xs font-bold'
              : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
          }`}
        >
          <Users className="w-4 h-4 text-[#FF6B00]" />
          <span>Manage Users ({users.length})</span>
        </button>

        <button
          onClick={() => setActiveTab('departments')}
          className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-colors whitespace-nowrap ${
            activeTab === 'departments'
              ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-white shadow-xs font-bold'
              : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
          }`}
        >
          <Building2 className="w-4 h-4 text-[#FF6B00]" />
          <span>Departments & Categories</span>
        </button>

        <button
          onClick={() => setActiveTab('settings')}
          className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-colors whitespace-nowrap ${
            activeTab === 'settings'
              ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-white shadow-xs font-bold'
              : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
          }`}
        >
          <Settings className="w-4 h-4 text-[#FF6B00]" />
          <span>System Policies & SLA</span>
        </button>

        <button
          onClick={() => setActiveTab('data')}
          className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-colors whitespace-nowrap ${
            activeTab === 'data'
              ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-white shadow-xs font-bold'
              : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
          }`}
        >
          <Download className="w-4 h-4 text-[#FF6B00]" />
          <span>Data Export & Maintenance</span>
        </button>
      </div>

      {/* TAB 1: MANAGE USERS */}
      {activeTab === 'users' && (
        <div className="bg-white dark:bg-[#1E262B] rounded-xl border border-slate-200 dark:border-slate-800 shadow-xs overflow-hidden space-y-4">
          <div className="p-4 sm:p-5 border-b border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h3 className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider">
                Ingrain Employee Directory
              </h3>
              <p className="text-[11px] text-slate-400">Registered users, roles, and department assignments</p>
            </div>
            <button
              onClick={() => setShowAddUserModal(true)}
              className="flex items-center gap-1.5 px-3 py-1.5 bg-[#FF6B00] hover:bg-[#e05e00] text-white text-xs font-semibold rounded-lg transition-colors shadow-xs self-start sm:self-center"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Add Employee / Agent</span>
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 dark:bg-slate-900/60 border-b border-slate-200 dark:border-slate-800 text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                <tr>
                  <th className="py-3 px-4">Employee</th>
                  <th className="py-3 px-4">Code</th>
                  <th className="py-3 px-4">Email</th>
                  <th className="py-3 px-4">Department</th>
                  <th className="py-3 px-4">Role</th>
                  <th className="py-3 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800/60">
                {users.map(u => (
                  <tr key={u.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/40">
                    <td className="py-3.5 px-4">
                      <div className="font-bold text-slate-900 dark:text-white">{u.name}</div>
                      <div className="text-[11px] text-slate-400">{u.designation}</div>
                    </td>
                    <td className="py-3.5 px-4 font-mono font-medium text-slate-700 dark:text-slate-300">
                      {u.employeeCode}
                    </td>
                    <td className="py-3.5 px-4 font-mono text-slate-500 text-[11px]">
                      {u.email}
                    </td>
                    <td className="py-3.5 px-4 font-medium text-slate-700 dark:text-slate-300">
                      {u.department}
                    </td>
                    <td className="py-3.5 px-4">
                      <span className={`text-[10px] font-semibold px-2 py-0.5 rounded capitalize ${
                        u.role === 'admin' ? 'bg-purple-100 text-purple-700 dark:bg-purple-950 dark:text-purple-300' :
                        u.role === 'agent' ? 'bg-blue-100 text-blue-700 dark:bg-blue-950 dark:text-blue-300' :
                        'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300'
                      }`}>
                        {u.role}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 text-right">
                      {u.id !== 'usr_admin' && (
                        <button
                          onClick={() => deleteUser(u.id)}
                          className="p-1 text-slate-400 hover:text-red-600 transition-colors"
                          title="Delete user"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 2: DEPARTMENTS & CATEGORIES */}
      {activeTab === 'departments' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            
            {/* Department SLA targets */}
            <div className="bg-white dark:bg-[#1E262B] p-5 rounded-xl border border-slate-200 dark:border-slate-800 shadow-xs space-y-4">
              <div>
                <h3 className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider">
                  Department SLA Configuration
                </h3>
                <p className="text-[11px] text-slate-400">Target hours for initial response and resolution</p>
              </div>

              <div className="space-y-3">
                {departments.map(d => (
                  <div key={d.name} className="flex items-center justify-between p-3 rounded-lg bg-slate-50 dark:bg-slate-900/60 border border-slate-200/80 dark:border-slate-800 text-xs">
                    <div>
                      <span className="font-bold text-slate-900 dark:text-white block">{d.name}</span>
                      <span className="text-[11px] text-slate-400">Lead: {d.leadAgent}</span>
                    </div>

                    <div className="flex items-center gap-2">
                      <input
                        type="number"
                        min={1}
                        max={72}
                        value={d.slaTargetHours}
                        onChange={e => updateDepartmentSla(d.name, parseInt(e.target.value) || 1)}
                        className="w-16 p-1.5 text-center font-mono font-bold bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-md"
                      />
                      <span className="text-slate-400 text-xs">Hours</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Add Category to Department */}
            <div className="bg-white dark:bg-[#1E262B] p-5 rounded-xl border border-slate-200 dark:border-slate-800 shadow-xs space-y-4">
              <div>
                <h3 className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider">
                  Add Request Category
                </h3>
                <p className="text-[11px] text-slate-400">Expand the taxonomy for department ticket intake</p>
              </div>

              {saveSuccessNotice && (
                <div className="p-2.5 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 text-xs rounded-lg flex items-center gap-2">
                  <Check className="w-4 h-4" />
                  <span>Category added successfully!</span>
                </div>
              )}

              <form onSubmit={handleAddCategory} className="space-y-3 text-xs">
                <div>
                  <label className="block text-slate-700 dark:text-slate-300 font-semibold mb-1">
                    Select Department
                  </label>
                  <select
                    value={selectedDeptForCat}
                    onChange={e => setSelectedDeptForCat(e.target.value as DepartmentType)}
                    className="w-full p-2 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg text-slate-900 dark:text-white focus:outline-hidden"
                  >
                    {departments.map(d => (
                      <option key={d.name} value={d.name}>{d.name}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-slate-700 dark:text-slate-300 font-semibold mb-1">
                    New Category Name
                  </label>
                  <input
                    type="text"
                    value={newCatName}
                    onChange={e => setNewCatName(e.target.value)}
                    placeholder="e.g. Drone Survey Flights, VR Client Gear, Plotter Calibration..."
                    required
                    className="w-full p-2 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-hidden"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-2 px-4 bg-[#FF6B00] hover:bg-[#e05e00] text-white font-semibold rounded-lg transition-colors shadow-xs"
                >
                  Add Category
                </button>
              </form>

              {/* Current Categories for selected dept */}
              <div className="pt-2 border-t border-slate-100 dark:border-slate-800">
                <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block mb-2">
                  Current {selectedDeptForCat} Categories
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {departments.find(d => d.name === selectedDeptForCat)?.categories.map(cat => (
                    <span
                      key={cat}
                      className="px-2.5 py-1 rounded-md bg-slate-100 dark:bg-slate-800 text-[11px] text-slate-700 dark:text-slate-300"
                    >
                      {cat}
                    </span>
                  ))}
                </div>
              </div>
            </div>

          </div>
        </div>
      )}

      {/* TAB 3: SYSTEM SETTINGS */}
      {activeTab === 'settings' && (
        <div className="bg-white dark:bg-[#1E262B] p-6 rounded-xl border border-slate-200 dark:border-slate-800 shadow-xs max-w-3xl space-y-6 text-xs">
          <div className="border-b border-slate-200 dark:border-slate-800 pb-3">
            <h3 className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider">
              HelpDesk System Policies
            </h3>
            <p className="text-[11px] text-slate-400">Configure global workflow automation and security</p>
          </div>

          <div className="space-y-4">
            <label className="flex items-center justify-between p-3 rounded-lg bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 cursor-pointer">
              <div>
                <span className="font-bold text-slate-900 dark:text-white block">Automatic Department Routing</span>
                <span className="text-[11px] text-slate-400">Automatically assign new tickets to department leads upon submission</span>
              </div>
              <input
                type="checkbox"
                checked={systemSettings.autoAssignmentEnabled}
                onChange={e => updateSystemSettings({ autoAssignmentEnabled: e.target.checked })}
                className="w-4 h-4 text-[#FF6B00] rounded focus:ring-[#FF6B00]"
              />
            </label>

            <label className="flex items-center justify-between p-3 rounded-lg bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 cursor-pointer">
              <div>
                <span className="font-bold text-slate-900 dark:text-white block">Email Dispatch Architecture</span>
                <span className="text-[11px] text-slate-400">Send SMTP email notifications for creation, assignment, and resolution</span>
              </div>
              <input
                type="checkbox"
                checked={systemSettings.emailNotificationsEnabled}
                onChange={e => updateSystemSettings({ emailNotificationsEnabled: e.target.checked })}
                className="w-4 h-4 text-[#FF6B00] rounded focus:ring-[#FF6B00]"
              />
            </label>

            <label className="flex items-center justify-between p-3 rounded-lg bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 cursor-pointer">
              <div>
                <span className="font-bold text-slate-900 dark:text-white block">SLA Near-Breach Warnings</span>
                <span className="text-[11px] text-slate-400">Highlight tickets with &lt; 2 hours remaining in the department queue</span>
              </div>
              <input
                type="checkbox"
                checked={systemSettings.slaBreachAlertsEnabled}
                onChange={e => updateSystemSettings({ slaBreachAlertsEnabled: e.target.checked })}
                className="w-4 h-4 text-[#FF6B00] rounded focus:ring-[#FF6B00]"
              />
            </label>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div>
                <label className="block font-bold text-slate-800 dark:text-slate-200 mb-1">
                  Company Domain
                </label>
                <input
                  type="text"
                  value={systemSettings.supportEmailDomain}
                  onChange={e => updateSystemSettings({ supportEmailDomain: e.target.value })}
                  className="w-full p-2 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg text-slate-900 dark:text-white focus:outline-hidden"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-800 dark:text-slate-200 mb-1">
                  Max Attachment File Size (MB)
                </label>
                <input
                  type="number"
                  value={systemSettings.maxAttachmentSizeMB}
                  onChange={e => updateSystemSettings({ maxAttachmentSizeMB: parseInt(e.target.value) || 25 })}
                  className="w-full p-2 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg text-slate-900 dark:text-white focus:outline-hidden"
                />
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 4: DATA EXPORT & MAINTENANCE */}
      {activeTab === 'data' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div className="bg-white dark:bg-[#1E262B] p-6 rounded-xl border border-slate-200 dark:border-slate-800 shadow-xs space-y-4 text-xs">
            <h3 className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider">
              Export Company Data
            </h3>
            <p className="text-slate-500 dark:text-slate-400 text-[11px] leading-relaxed">
              Export comprehensive ticket logs, employee activity, and resolution histories for external auditing or management presentations.
            </p>
            <div className="flex gap-3 pt-2">
              <button
                onClick={() => exportData('csv')}
                className="flex items-center gap-2 px-4 py-2 bg-[#263238] dark:bg-slate-700 text-white font-semibold rounded-lg hover:bg-slate-800 transition-colors"
              >
                <Download className="w-4 h-4" />
                <span>Download Tickets (CSV)</span>
              </button>
              <button
                onClick={() => exportData('json')}
                className="flex items-center gap-2 px-4 py-2 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-semibold rounded-lg transition-colors border border-slate-200 dark:border-slate-700"
              >
                <Download className="w-4 h-4" />
                <span>Full Backup (JSON)</span>
              </button>
            </div>
          </div>

          <div className="bg-white dark:bg-[#1E262B] p-6 rounded-xl border border-slate-200 dark:border-slate-800 shadow-xs space-y-4 text-xs">
            <h3 className="text-xs font-bold text-red-600 uppercase tracking-wider">
              Demo Data Reset
            </h3>
            <p className="text-slate-500 dark:text-slate-400 text-[11px] leading-relaxed">
              Reset all tickets, audit histories, and notifications back to the initial factory seed state for demo evaluations.
            </p>
            <button
              onClick={() => {
                if (window.confirm('Reset all demo tickets and restore default Ingrain Architects data?')) {
                  resetAllData();
                }
              }}
              className="flex items-center gap-2 px-4 py-2 bg-red-50 hover:bg-red-100 dark:bg-red-950/40 text-red-700 dark:text-red-300 border border-red-200 dark:border-red-900 font-semibold rounded-lg transition-colors"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Reset to Default Demo State</span>
            </button>
          </div>
        </div>
      )}

      {/* ADD USER MODAL */}
      {showAddUserModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-in fade-in duration-150">
          <div className="w-full max-w-md bg-white dark:bg-[#1E262B] rounded-xl shadow-2xl border border-slate-200 dark:border-slate-800 p-6 space-y-4 text-xs">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white">
              Add New User / Employee
            </h3>

            <form onSubmit={handleCreateUser} className="space-y-3">
              <div>
                <label className="block text-slate-700 dark:text-slate-300 font-semibold mb-1">
                  Full Name
                </label>
                <input
                  type="text"
                  value={newUserName}
                  onChange={e => setNewUserName(e.target.value)}
                  required
                  placeholder="e.g. Rahul Shah"
                  className="w-full p-2 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg"
                />
              </div>

              <div>
                <label className="block text-slate-700 dark:text-slate-300 font-semibold mb-1">
                  Company Email
                </label>
                <input
                  type="email"
                  value={newUserEmail}
                  onChange={e => setNewUserEmail(e.target.value)}
                  required
                  placeholder="rahul.shah@ingrainarchitects.com"
                  className="w-full p-2 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-700 dark:text-slate-300 font-semibold mb-1">
                    Role
                  </label>
                  <select
                    value={newUserRole}
                    onChange={e => setNewUserRole(e.target.value as UserRole)}
                    className="w-full p-2 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg"
                  >
                    <option value="employee">Employee</option>
                    <option value="agent">Department Agent</option>
                    <option value="admin">Administrator</option>
                  </select>
                </div>

                <div>
                  <label className="block text-slate-700 dark:text-slate-300 font-semibold mb-1">
                    Department
                  </label>
                  <select
                    value={newUserDept}
                    onChange={e => setNewUserDept(e.target.value as any)}
                    className="w-full p-2 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg"
                  >
                    <option value="Architecture">Architecture</option>
                    <option value="IT Support">IT Support</option>
                    <option value="HR Support">HR Support</option>
                    <option value="Admin Support">Admin Support</option>
                    <option value="Finance Support">Finance Support</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-700 dark:text-slate-300 font-semibold mb-1">
                    Employee Code
                  </label>
                  <input
                    type="text"
                    value={newUserCode}
                    onChange={e => setNewUserCode(e.target.value)}
                    placeholder="ING-EMP-205"
                    className="w-full p-2 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg"
                  />
                </div>

                <div>
                  <label className="block text-slate-700 dark:text-slate-300 font-semibold mb-1">
                    Designation
                  </label>
                  <input
                    type="text"
                    value={newUserDesignation}
                    onChange={e => setNewUserDesignation(e.target.value)}
                    placeholder="Project Architect"
                    className="w-full p-2 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg"
                  />
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-3 border-t border-slate-100 dark:border-slate-800">
                <button
                  type="button"
                  onClick={() => setShowAddUserModal(false)}
                  className="px-3 py-1.5 text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-1.5 bg-[#FF6B00] hover:bg-[#e05e00] text-white font-semibold rounded-lg"
                >
                  Save User
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
