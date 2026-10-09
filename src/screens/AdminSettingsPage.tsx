import React, { useState } from 'react';
import { useHelpDesk } from '../context/HelpDeskContext';
import { DepartmentType, AppRole, User } from '../types';
import { 
  Users, 
  Building2, 
  ShieldCheck, 
  Clock, 
  KeyRound, 
  Plus, 
  Trash2, 
  Check, 
  Edit3, 
  UserX, 
  UserCheck, 
  Search, 
  Lock, 
  Download, 
  RotateCcw, 
  Activity, 
  LogIn, 
  AlertTriangle,
  X,
  Shield,
  Layers,
  CheckCircle2,
  XCircle,
  Laptop,
  Mail,
  Eye,
  EyeOff,
  AlertCircle
} from 'lucide-react';

export const AdminSettingsPage: React.FC = () => {
  const { 
    currentUser,
    users, 
    roles,
    permissions,
    activityLogs,
    loginHistory,
    departments, 
    systemSettings, 
    updateSystemSettings, 
    createUser, 
    updateUser,
    toggleUserStatus,
    resetUserPassword,
    deleteUser, 
    updateRolePermissions,
    addCategoryToDepartment, 
    updateDepartmentSla, 
    exportData, 
    resetAllData 
  } = useHelpDesk();

  const [activeTab, setActiveTab] = useState<'users' | 'departments' | 'roles' | 'activity' | 'login_history' | 'backup'>('users');
  
  // User Filters & Search
  const [userSearch, setUserSearch] = useState('');
  const [roleFilter, setRoleFilter] = useState<string>('All');
  const [statusFilter, setStatusFilter] = useState<string>('All');

  // Modals
  const [showAddUserModal, setShowAddUserModal] = useState(false);
  const [editingUser, setEditingUser] = useState<User | null>(null);
  const [resettingUser, setResettingUser] = useState<User | null>(null);
  const [newPasswordInput, setNewPasswordInput] = useState('');
  const [resetSuccessNotice, setResetSuccessNotice] = useState(false);

  // New User Form State
  const [newUserName, setNewUserName] = useState('');
  const [newUserEmail, setNewUserEmail] = useState('');
  const [newUserPassword, setNewUserPassword] = useState('Ingrain@2026');
  const [showNewUserPassword, setShowNewUserPassword] = useState(false);
  const [createUserError, setCreateUserError] = useState('');
  const [newUserRole, setNewUserRole] = useState<AppRole>('Employee');
  const [newUserDept, setNewUserDept] = useState<DepartmentType | 'Architecture'>('Architecture');
  const [newUserCode, setNewUserCode] = useState('');
  const [newUserDesignation, setNewUserDesignation] = useState('');

  // Department Category Form State
  const [selectedDeptForCat, setSelectedDeptForCat] = useState<DepartmentType>('IT Support');
  const [newCatName, setNewCatName] = useState('');
  const [catSuccessNotice, setCatSuccessNotice] = useState(false);

  // Security Access Guard (Only Super Admin)
  if (currentUser?.role !== 'Super Admin') {
    return (
      <div className="bg-white dark:bg-[#1E262B] p-10 rounded-2xl border border-red-200 dark:border-red-900/50 shadow-lg text-center space-y-4 max-w-lg mx-auto my-12">
        <div className="w-14 h-14 rounded-full bg-red-50 dark:bg-red-950/40 text-red-600 flex items-center justify-center mx-auto">
          <Shield className="w-8 h-8" />
        </div>
        <div className="space-y-1">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">
            Access Restricted to Super Administrators
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Your current role (<strong className="text-slate-700 dark:text-slate-300">{currentUser?.role}</strong>) does not have authorization to view the Microsoft 365 Admin Center.
          </p>
        </div>
      </div>
    );
  }

  // Filtered Users List
  const filteredUsers = users.filter(u => {
    if (userSearch.trim()) {
      const q = userSearch.toLowerCase();
      const match = u.name.toLowerCase().includes(q) || u.email.toLowerCase().includes(q) || u.employeeCode.toLowerCase().includes(q);
      if (!match) return false;
    }
    if (roleFilter !== 'All' && u.role !== roleFilter) return false;
    if (statusFilter !== 'All' && u.status !== statusFilter) return false;
    return true;
  });

  const handleCreateUser = async (e: React.FormEvent) => {
    e.preventDefault();
    setCreateUserError('');
    if (!newUserName.trim() || !newUserEmail.trim()) {
      setCreateUserError('Please provide both full name and an email address.');
      return;
    }

    try {
      await createUser({
        name: newUserName,
        email: newUserEmail,
        password: newUserPassword,
        role: newUserRole,
        department: newUserDept,
        employeeCode: newUserCode || `ING-EMP-${Math.floor(100 + Math.random() * 900)}`,
        designation: newUserDesignation || 'Architectural Specialist'
      });

      setShowAddUserModal(false);
      setNewUserName('');
      setNewUserEmail('');
      setNewUserPassword('Ingrain@2026');
      setNewUserCode('');
      setNewUserDesignation('');
      setCreateUserError('');
    } catch (err: any) {
      setCreateUserError(err.message || 'Failed to create user account.');
    }
  };

  const handleEditUserSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingUser) return;
    updateUser(editingUser.id, {
      name: editingUser.name,
      email: editingUser.email,
      department: editingUser.department,
      designation: editingUser.designation,
      role: editingUser.role,
      status: editingUser.status
    });
    setEditingUser(null);
  };

  const handleResetPasswordSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!resettingUser || !newPasswordInput.trim()) return;

    await resetUserPassword(resettingUser.id, newPasswordInput.trim());
    setResetSuccessNotice(true);
    setTimeout(() => {
      setResetSuccessNotice(false);
      setResettingUser(null);
      setNewPasswordInput('');
    }, 1500);
  };

  const handleAddCategory = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCatName.trim()) return;
    addCategoryToDepartment(selectedDeptForCat, newCatName.trim());
    setNewCatName('');
    setCatSuccessNotice(true);
    setTimeout(() => setCatSuccessNotice(false), 2000);
  };

  const togglePermissionForRole = (roleName: AppRole, permId: string) => {
    const roleDef = roles.find(r => r.name === roleName);
    if (!roleDef) return;
    const hasPerm = roleDef.permissions.includes(permId);
    const updated = hasPerm 
      ? roleDef.permissions.filter(p => p !== permId) 
      : [...roleDef.permissions, permId];
    updateRolePermissions(roleName, updated);
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-150">
      
      {/* Top Header */}
      <div className="border-b border-slate-200 dark:border-slate-800 pb-4">
        <div className="flex items-center gap-2">
          <span className="text-xs font-bold text-[#FF6B00] uppercase tracking-wider">
            Microsoft 365 Architecture
          </span>
          <span className="text-slate-400">·</span>
          <span className="text-xs text-slate-500 font-mono">Ingrain Admin Center</span>
        </div>
        <h1 className="text-xl sm:text-2xl font-bold text-[#263238] dark:text-white tracking-tight mt-0.5">
          Organization Administration & Security
        </h1>
        <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
          Manage corporate user directories, role-based access control (RBAC), department queues, activity streams, and sign-in logs.
        </p>
      </div>

      {/* Segmented Admin Center Navigation */}
      <div className="flex items-center gap-1.5 p-1 bg-slate-100 dark:bg-slate-900 rounded-xl overflow-x-auto text-xs font-semibold">
        <button
          onClick={() => setActiveTab('users')}
          className={`flex items-center gap-2 px-3.5 py-2 rounded-lg transition-colors whitespace-nowrap ${
            activeTab === 'users'
              ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-white shadow-xs font-bold'
              : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
          }`}
        >
          <Users className="w-4 h-4 text-[#FF6B00]" />
          <span>Active Users ({users.length})</span>
        </button>

        <button
          onClick={() => setActiveTab('roles')}
          className={`flex items-center gap-2 px-3.5 py-2 rounded-lg transition-colors whitespace-nowrap ${
            activeTab === 'roles'
              ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-white shadow-xs font-bold'
              : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
          }`}
        >
          <ShieldCheck className="w-4 h-4 text-[#FF6B00]" />
          <span>Roles & Permissions ({roles.length})</span>
        </button>

        <button
          onClick={() => setActiveTab('departments')}
          className={`flex items-center gap-2 px-3.5 py-2 rounded-lg transition-colors whitespace-nowrap ${
            activeTab === 'departments'
              ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-white shadow-xs font-bold'
              : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
          }`}
        >
          <Building2 className="w-4 h-4 text-[#FF6B00]" />
          <span>Departments ({departments.length})</span>
        </button>

        <button
          onClick={() => setActiveTab('activity')}
          className={`flex items-center gap-2 px-3.5 py-2 rounded-lg transition-colors whitespace-nowrap ${
            activeTab === 'activity'
              ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-white shadow-xs font-bold'
              : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
          }`}
        >
          <Activity className="w-4 h-4 text-[#FF6B00]" />
          <span>Activity Logs ({activityLogs.length})</span>
        </button>

        <button
          onClick={() => setActiveTab('login_history')}
          className={`flex items-center gap-2 px-3.5 py-2 rounded-lg transition-colors whitespace-nowrap ${
            activeTab === 'login_history'
              ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-white shadow-xs font-bold'
              : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
          }`}
        >
          <LogIn className="w-4 h-4 text-[#FF6B00]" />
          <span>Sign-in History ({loginHistory.length})</span>
        </button>

        <button
          onClick={() => setActiveTab('backup')}
          className={`flex items-center gap-2 px-3.5 py-2 rounded-lg transition-colors whitespace-nowrap ${
            activeTab === 'backup'
              ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-white shadow-xs font-bold'
              : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
          }`}
        >
          <Download className="w-4 h-4 text-[#FF6B00]" />
          <span>Export & Backup</span>
        </button>
      </div>

      {/* TAB 1: USERS (USER MANAGEMENT) */}
      {activeTab === 'users' && (
        <div className="bg-white dark:bg-[#1E262B] rounded-xl border border-slate-200 dark:border-slate-800 shadow-xs overflow-hidden space-y-4">
          
          {/* Action Header */}
          <div className="p-4 sm:p-5 border-b border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h3 className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider">
                User Accounts Directory
              </h3>
              <p className="text-[11px] text-slate-400">Manage employee access, assign departments, reset passwords, or disable accounts</p>
            </div>
            
            <button
              onClick={() => {
                setShowAddUserModal(true);
                setCreateUserError('');
              }}
              className="flex items-center gap-1.5 px-3.5 py-2 bg-[#FF6B00] hover:bg-[#e05e00] text-white text-xs font-semibold rounded-lg transition-colors shadow-xs self-start sm:self-center"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Add a User</span>
            </button>
          </div>

          {/* Private Enterprise Portal RBAC Notice */}
          <div className="mx-4 sm:mx-5 p-3 rounded-lg bg-orange-50/70 dark:bg-orange-950/20 border border-orange-200/70 dark:border-orange-800/40 flex items-start gap-2.5 text-xs">
            <ShieldCheck className="w-4 h-4 text-[#FF6B00] shrink-0 mt-0.5" />
            <div className="space-y-0.5">
              <span className="font-semibold text-slate-800 dark:text-slate-200">
                Private Enterprise User Access Control
              </span>
              <p className="text-[11px] text-slate-600 dark:text-slate-400 leading-relaxed">
                This portal supports <strong>any email ID domain</strong> (such as @gmail.com, @outlook.com, @yahoo.com, or private enterprise domains) and custom passwords created by the Admin. Users authenticate securely with role-based access control.
              </p>
            </div>
          </div>

          {/* Search & Filter Strip */}
          <div className="px-4 sm:px-5 flex flex-wrap items-center gap-3 text-xs">
            <div className="relative flex-1 min-w-[200px]">
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-2.5" />
              <input
                type="text"
                value={userSearch}
                onChange={e => setUserSearch(e.target.value)}
                placeholder="Search by name, email, employee code..."
                className="w-full pl-8 pr-3 py-1.5 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg text-slate-900 dark:text-white placeholder:text-slate-400 text-xs focus:outline-hidden"
              />
            </div>

            <div className="flex items-center gap-2">
              <span className="text-slate-400">Role:</span>
              <select
                value={roleFilter}
                onChange={e => setRoleFilter(e.target.value)}
                className="p-1.5 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg text-slate-800 dark:text-slate-200 text-xs"
              >
                <option value="All">All Roles</option>
                {roles.map(r => (
                  <option key={r.name} value={r.name}>{r.name}</option>
                ))}
              </select>
            </div>

            <div className="flex items-center gap-2">
              <span className="text-slate-400">Status:</span>
              <select
                value={statusFilter}
                onChange={e => setStatusFilter(e.target.value)}
                className="p-1.5 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg text-slate-800 dark:text-slate-200 text-xs"
              >
                <option value="All">All Statuses</option>
                <option value="Active">Active</option>
                <option value="Inactive">Inactive</option>
              </select>
            </div>
          </div>

          {/* Users Table */}
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 dark:bg-slate-900/60 border-b border-slate-200 dark:border-slate-800 text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                <tr>
                  <th className="py-3 px-4">Display Name</th>
                  <th className="py-3 px-4">User ID / Email</th>
                  <th className="py-3 px-4">Role</th>
                  <th className="py-3 px-4">Department</th>
                  <th className="py-3 px-4">Status</th>
                  <th className="py-3 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800/60">
                {filteredUsers.map(u => (
                  <tr key={u.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/40 transition-colors">
                    <td className="py-3 px-4">
                      <div className="font-bold text-slate-900 dark:text-white">{u.name}</div>
                      <div className="text-[10px] text-slate-400 font-mono">{u.employeeCode} · {u.designation}</div>
                    </td>

                    <td className="py-3 px-4 font-mono text-slate-600 dark:text-slate-300 text-[11px]">
                      {u.email}
                    </td>

                    <td className="py-3 px-4">
                      <span className={`text-[10px] font-semibold px-2 py-0.5 rounded capitalize ${
                        u.role === 'Super Admin' ? 'bg-purple-100 text-purple-700 dark:bg-purple-950 dark:text-purple-300' :
                        u.role.includes('Agent') ? 'bg-blue-100 text-blue-700 dark:bg-blue-950 dark:text-blue-300' :
                        'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300'
                      }`}>
                        {u.role}
                      </span>
                    </td>

                    <td className="py-3 px-4 text-slate-700 dark:text-slate-300 font-medium">
                      {u.department}
                    </td>

                    <td className="py-3 px-4">
                      <span className={`inline-flex items-center gap-1 text-[10px] font-semibold px-2 py-0.5 rounded ${
                        u.status === 'Active'
                          ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-300'
                          : 'bg-red-50 text-red-700 dark:bg-red-950/40 dark:text-red-300'
                      }`}>
                        <span className={`w-1.5 h-1.5 rounded-full ${u.status === 'Active' ? 'bg-emerald-500' : 'bg-red-500'}`} />
                        <span>{u.status}</span>
                      </span>
                    </td>

                    <td className="py-3 px-4 text-right space-x-1 whitespace-nowrap">
                      {/* Edit Button */}
                      <button
                        onClick={() => setEditingUser(u)}
                        className="p-1.5 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 rounded hover:bg-slate-100 dark:hover:bg-slate-800"
                        title="Edit User Details"
                      >
                        <Edit3 className="w-3.5 h-3.5" />
                      </button>

                      {/* Reset Password Button */}
                      <button
                        onClick={() => {
                          setResettingUser(u);
                          setNewPasswordInput('Ingrain@2026');
                        }}
                        className="p-1.5 text-slate-400 hover:text-amber-600 rounded hover:bg-slate-100 dark:hover:bg-slate-800"
                        title="Reset Password"
                      >
                        <KeyRound className="w-3.5 h-3.5" />
                      </button>

                      {/* Disable / Enable Toggle */}
                      {u.id !== currentUser.id && (
                        <button
                          onClick={() => toggleUserStatus(u.id)}
                          className={`p-1.5 rounded hover:bg-slate-100 dark:hover:bg-slate-800 ${
                            u.status === 'Active' ? 'text-slate-400 hover:text-red-600' : 'text-emerald-600 hover:text-emerald-700'
                          }`}
                          title={u.status === 'Active' ? 'Disable User' : 'Enable User'}
                        >
                          {u.status === 'Active' ? <UserX className="w-3.5 h-3.5" /> : <UserCheck className="w-3.5 h-3.5" />}
                        </button>
                      )}

                      {/* Delete */}
                      {u.id !== currentUser.id && (
                        <button
                          onClick={() => {
                            if (window.confirm(`Permanently remove ${u.name} (${u.email}) from organization directory?`)) {
                              deleteUser(u.id);
                            }
                          }}
                          className="p-1.5 text-slate-400 hover:text-red-600 rounded hover:bg-slate-100 dark:hover:bg-slate-800"
                          title="Delete User"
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

      {/* TAB 2: ROLES & PERMISSIONS MATRIX */}
      {activeTab === 'roles' && (
        <div className="bg-white dark:bg-[#1E262B] rounded-xl border border-slate-200 dark:border-slate-800 shadow-xs p-6 space-y-6">
          <div>
            <h3 className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider">
              Role-Based Access Control (RBAC) Matrix
            </h3>
            <p className="text-[11px] text-slate-400">
              Configure explicit granular permissions for Super Admin, Department Agents, and Studio Employees.
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border border-slate-200 dark:border-slate-800 rounded-lg">
              <thead className="bg-slate-50 dark:bg-slate-900/60 border-b border-slate-200 dark:border-slate-800">
                <tr>
                  <th className="py-3 px-4 font-bold text-slate-700 dark:text-slate-300 w-1/3">
                    System Permission
                  </th>
                  {roles.map(r => (
                    <th key={r.id} className="py-3 px-2 text-center font-bold text-slate-700 dark:text-slate-300 text-[11px]">
                      {r.name}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800/60">
                {permissions.map(perm => (
                  <tr key={perm.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/30">
                    <td className="py-2.5 px-4">
                      <div className="font-semibold text-slate-900 dark:text-white">{perm.name}</div>
                      <div className="text-[10px] text-slate-400">{perm.description}</div>
                    </td>
                    {roles.map(r => {
                      const isSuper = r.name === 'Super Admin';
                      const isAssigned = isSuper || r.permissions.includes(perm.id);

                      return (
                        <td key={r.id} className="py-2.5 px-2 text-center">
                          <input
                            type="checkbox"
                            disabled={isSuper}
                            checked={isAssigned}
                            onChange={() => togglePermissionForRole(r.name, perm.id)}
                            className="rounded text-[#FF6B00] focus:ring-[#FF6B00] cursor-pointer disabled:opacity-50"
                          />
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 3: DEPARTMENTS & CATEGORIES */}
      {activeTab === 'departments' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Department SLAs */}
          <div className="bg-white dark:bg-[#1E262B] p-5 rounded-xl border border-slate-200 dark:border-slate-800 shadow-xs space-y-4">
            <div>
              <h3 className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider">
                Department Response SLA Targets
              </h3>
              <p className="text-[11px] text-slate-400">Target hours for initial response and resolution</p>
            </div>

            <div className="space-y-3">
              {departments.map(d => (
                <div key={d.name} className="flex items-center justify-between p-3 rounded-lg bg-slate-50 dark:bg-slate-900/60 border border-slate-200/80 dark:border-slate-800 text-xs">
                  <div>
                    <span className="font-bold text-slate-900 dark:text-white block">{d.name}</span>
                    <span className="text-[11px] text-slate-400">Assigned Lead: {d.leadAgent}</span>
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
              <p className="text-[11px] text-slate-400">Expand the intake taxonomy for departments</p>
            </div>

            {catSuccessNotice && (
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
                  placeholder="e.g. Drone Surveys, VR Presentation AV, Structural Blueprint Plotting..."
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
      )}

      {/* TAB 4: ACTIVITY LOGS */}
      {activeTab === 'activity' && (
        <div className="bg-white dark:bg-[#1E262B] rounded-xl border border-slate-200 dark:border-slate-800 shadow-xs overflow-hidden">
          <div className="p-4 sm:p-5 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
            <div>
              <h3 className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider">
                System Activity & Audit Stream
              </h3>
              <p className="text-[11px] text-slate-400">Permanent record of ticket creation, status changes, and user management actions</p>
            </div>
            <span className="text-[11px] font-mono text-slate-400">{activityLogs.length} Events Logged</span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 dark:bg-slate-900/60 border-b border-slate-200 dark:border-slate-800 text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                <tr>
                  <th className="py-3 px-4">Timestamp</th>
                  <th className="py-3 px-4">Actor</th>
                  <th className="py-3 px-4">Action</th>
                  <th className="py-3 px-4">Target</th>
                  <th className="py-3 px-4">Details</th>
                  <th className="py-3 px-4 text-right">IP</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800/60">
                {activityLogs.map(log => (
                  <tr key={log.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/40">
                    <td className="py-3 px-4 font-mono text-[11px] text-slate-400 whitespace-nowrap">
                      {new Date(log.timestamp).toLocaleString()}
                    </td>
                    <td className="py-3 px-4 whitespace-nowrap">
                      <span className="font-semibold text-slate-900 dark:text-white">{log.userName}</span>
                      <span className="text-[10px] text-slate-400 block">{log.userRole}</span>
                    </td>
                    <td className="py-3 px-4 font-semibold text-[#FF6B00] whitespace-nowrap">
                      {log.action}
                    </td>
                    <td className="py-3 px-4 font-mono text-slate-700 dark:text-slate-300 whitespace-nowrap">
                      {log.target}
                    </td>
                    <td className="py-3 px-4 text-slate-600 dark:text-slate-300 max-w-xs truncate">
                      {log.details}
                    </td>
                    <td className="py-3 px-4 text-right font-mono text-slate-400 text-[11px] whitespace-nowrap">
                      {log.ipAddress || '192.168.1.104'}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 5: SIGN-IN HISTORY */}
      {activeTab === 'login_history' && (
        <div className="bg-white dark:bg-[#1E262B] rounded-xl border border-slate-200 dark:border-slate-800 shadow-xs overflow-hidden">
          <div className="p-4 sm:p-5 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
            <div>
              <h3 className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider">
                User Sign-in & Authentication Logs
              </h3>
              <p className="text-[11px] text-slate-400">Security history tracking successful authentications and failed login attempts</p>
            </div>
            <span className="text-[11px] font-mono text-slate-400">{loginHistory.length} Sign-ins</span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 dark:bg-slate-900/60 border-b border-slate-200 dark:border-slate-800 text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                <tr>
                  <th className="py-3 px-4">Date & Time</th>
                  <th className="py-3 px-4">User ID / Email</th>
                  <th className="py-3 px-4">Status</th>
                  <th className="py-3 px-4">Client Device</th>
                  <th className="py-3 px-4 text-right">IP Address</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800/60">
                {loginHistory.map(entry => (
                  <tr key={entry.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/40">
                    <td className="py-3 px-4 font-mono text-[11px] text-slate-400 whitespace-nowrap">
                      {new Date(entry.timestamp).toLocaleString()}
                    </td>
                    <td className="py-3 px-4 font-mono text-slate-800 dark:text-slate-200 font-semibold whitespace-nowrap">
                      {entry.email}
                    </td>
                    <td className="py-3 px-4 whitespace-nowrap">
                      <span className={`inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded ${
                        entry.status === 'Success'
                          ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-300'
                          : 'bg-red-50 text-red-700 dark:bg-red-950/40 dark:text-red-300'
                      }`}>
                        {entry.status === 'Success' ? <CheckCircle2 className="w-3 h-3" /> : <XCircle className="w-3 h-3" />}
                        <span>{entry.status}</span>
                      </span>
                      {entry.reason && (
                        <span className="text-[10px] text-slate-400 block mt-0.5">{entry.reason}</span>
                      )}
                    </td>
                    <td className="py-3 px-4 text-slate-500 max-w-xs truncate">
                      {entry.deviceInfo}
                    </td>
                    <td className="py-3 px-4 text-right font-mono text-slate-400 text-[11px] whitespace-nowrap">
                      {entry.ipAddress}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 6: BACKUP & DATA MAINTENANCE */}
      {activeTab === 'backup' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div className="bg-white dark:bg-[#1E262B] p-6 rounded-xl border border-slate-200 dark:border-slate-800 shadow-xs space-y-4 text-xs">
            <h3 className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider">
              Export Organizational Data
            </h3>
            <p className="text-slate-500 dark:text-slate-400 text-[11px] leading-relaxed">
              Export full database dumps including tickets, user records (with protected passwords), roles, and activity logs.
            </p>
            <div className="flex gap-3 pt-2">
              <button
                onClick={() => exportData('csv')}
                className="flex items-center gap-2 px-4 py-2 bg-[#263238] dark:bg-slate-700 text-white font-semibold rounded-lg hover:bg-slate-800 transition-colors"
              >
                <Download className="w-4 h-4" />
                <span>Export Tickets (CSV)</span>
              </button>
              <button
                onClick={() => exportData('json')}
                className="flex items-center gap-2 px-4 py-2 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-semibold rounded-lg transition-colors border border-slate-200 dark:border-slate-700"
              >
                <Download className="w-4 h-4" />
                <span>Full System Backup (JSON)</span>
              </button>
            </div>
          </div>

          <div className="bg-white dark:bg-[#1E262B] p-6 rounded-xl border border-slate-200 dark:border-slate-800 shadow-xs space-y-4 text-xs">
            <h3 className="text-xs font-bold text-red-600 uppercase tracking-wider">
              System Factory Reset
            </h3>
            <p className="text-slate-500 dark:text-slate-400 text-[11px] leading-relaxed">
              Restore default organizational users, system roles, and demo tickets.
            </p>
            <button
              onClick={() => {
                if (window.confirm('Reset all directory and ticket data back to default?')) {
                  resetAllData();
                }
              }}
              className="flex items-center gap-2 px-4 py-2 bg-red-50 hover:bg-red-100 dark:bg-red-950/40 text-red-700 dark:text-red-300 border border-red-200 dark:border-red-900 font-semibold rounded-lg transition-colors"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Reset to Default Directory</span>
            </button>
          </div>
        </div>
      )}

      {/* MODAL: ADD USER */}
      {showAddUserModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-in fade-in duration-150">
          <div className="w-full max-w-md bg-white dark:bg-[#1E262B] rounded-xl shadow-2xl border border-slate-200 dark:border-slate-800 p-6 space-y-4 text-xs">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                  Add User to Enterprise Directory
                </h3>
                <p className="text-[11px] text-slate-400">Supports any public or private email domain and custom password</p>
              </div>
              <button onClick={() => setShowAddUserModal(false)} className="text-slate-400">
                <X className="w-4 h-4" />
              </button>
            </div>

            {createUserError && (
              <div className="p-2.5 rounded-lg bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-900 text-red-600 dark:text-red-400 flex items-start gap-2 text-[11px]">
                <AlertCircle className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                <span>{createUserError}</span>
              </div>
            )}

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
                  placeholder="e.g. Rahul Sharma"
                  className="w-full p-2 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg text-slate-900 dark:text-white placeholder:text-slate-400"
                />
              </div>

              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="block text-slate-700 dark:text-slate-300 font-semibold">
                    Email ID / User ID (Any Domain Supported)
                  </label>
                  <span className="text-[10px] text-emerald-600 dark:text-emerald-400 font-medium">Any domain allowed</span>
                </div>
                <div className="relative">
                  <Mail className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-2.5" />
                  <input
                    type="email"
                    value={newUserEmail}
                    onChange={e => setNewUserEmail(e.target.value)}
                    required
                    placeholder="e.g. rahul@gmail.com, tushar@outlook.com, user@partner.org"
                    className="w-full pl-8 pr-3 py-2 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg text-slate-900 dark:text-white placeholder:text-slate-400"
                  />
                </div>
                <p className="text-[10px] text-slate-400 mt-1">
                  Works with Gmail, Outlook, Yahoo, or any corporate/private domain.
                </p>
              </div>

              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="block text-slate-700 dark:text-slate-300 font-semibold">
                    Initial Password (Any Custom Password)
                  </label>
                  <button
                    type="button"
                    onClick={() => setShowNewUserPassword(prev => !prev)}
                    className="text-[10px] text-[#FF6B00] hover:underline flex items-center gap-1"
                  >
                    {showNewUserPassword ? <EyeOff className="w-3 h-3" /> : <Eye className="w-3 h-3" />}
                    <span>{showNewUserPassword ? 'Hide' : 'Show'}</span>
                  </button>
                </div>
                <div className="relative">
                  <input
                    type={showNewUserPassword ? 'text' : 'password'}
                    value={newUserPassword}
                    onChange={e => setNewUserPassword(e.target.value)}
                    required
                    placeholder="Set any password for this account"
                    className="w-full p-2 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg text-slate-900 dark:text-white font-mono"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-700 dark:text-slate-300 font-semibold mb-1">
                    Role (RBAC)
                  </label>
                  <select
                    value={newUserRole}
                    onChange={e => setNewUserRole(e.target.value as AppRole)}
                    className="w-full p-2 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg text-slate-900 dark:text-white"
                  >
                    {roles.map(r => (
                      <option key={r.name} value={r.name}>{r.name}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-slate-700 dark:text-slate-300 font-semibold mb-1">
                    Department
                  </label>
                  <select
                    value={newUserDept}
                    onChange={e => setNewUserDept(e.target.value as any)}
                    className="w-full p-2 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg text-slate-900 dark:text-white"
                  >
                    <option value="Architecture">Architecture</option>
                    <option value="IT Support">IT Support</option>
                    <option value="HR Support">HR Support</option>
                    <option value="Admin Support">Admin Support</option>
                    <option value="Finance Support">Finance Support</option>
                    <option value="Contracts">Contracts</option>
                    <option value="Travel Desk">Travel Desk</option>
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
                    className="w-full p-2 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg text-slate-900 dark:text-white"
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
                    className="w-full p-2 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg text-slate-900 dark:text-white"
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
                  className="px-4 py-1.5 bg-[#FF6B00] hover:bg-[#e05e00] text-white font-semibold rounded-lg shadow-xs"
                >
                  Create User
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL: EDIT USER */}
      {editingUser && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-in fade-in duration-150">
          <div className="w-full max-w-md bg-white dark:bg-[#1E262B] rounded-xl shadow-2xl border border-slate-200 dark:border-slate-800 p-6 space-y-4 text-xs">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                Edit User Details ({editingUser.employeeCode})
              </h3>
              <button onClick={() => setEditingUser(null)} className="text-slate-400">
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleEditUserSubmit} className="space-y-3">
              <div>
                <label className="block text-slate-700 dark:text-slate-300 font-semibold mb-1">
                  Full Name
                </label>
                <input
                  type="text"
                  value={editingUser.name}
                  onChange={e => setEditingUser({ ...editingUser, name: e.target.value })}
                  required
                  className="w-full p-2 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg text-slate-900 dark:text-white"
                />
              </div>

              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="block text-slate-700 dark:text-slate-300 font-semibold">
                    Email ID / User ID (Any Domain Allowed)
                  </label>
                  <span className="text-[10px] text-emerald-600 dark:text-emerald-400 font-medium">Any domain allowed</span>
                </div>
                <input
                  type="email"
                  value={editingUser.email}
                  onChange={e => setEditingUser({ ...editingUser, email: e.target.value })}
                  required
                  placeholder="e.g. user@gmail.com, name@domain.com"
                  className="w-full p-2 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg text-slate-900 dark:text-white"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-700 dark:text-slate-300 font-semibold mb-1">
                    Role (RBAC)
                  </label>
                  <select
                    value={editingUser.role}
                    onChange={e => setEditingUser({ ...editingUser, role: e.target.value as AppRole })}
                    className="w-full p-2 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg text-slate-900 dark:text-white"
                  >
                    {roles.map(r => (
                      <option key={r.name} value={r.name}>{r.name}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-slate-700 dark:text-slate-300 font-semibold mb-1">
                    Department
                  </label>
                  <select
                    value={editingUser.department}
                    onChange={e => setEditingUser({ ...editingUser, department: e.target.value as any })}
                    className="w-full p-2 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg text-slate-900 dark:text-white"
                  >
                    <option value="Architecture">Architecture</option>
                    <option value="IT Support">IT Support</option>
                    <option value="HR Support">HR Support</option>
                    <option value="Admin Support">Admin Support</option>
                    <option value="Finance Support">Finance Support</option>
                    <option value="Contracts">Contracts</option>
                    <option value="Travel Desk">Travel Desk</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-slate-700 dark:text-slate-300 font-semibold mb-1">
                  Designation
                </label>
                <input
                  type="text"
                  value={editingUser.designation}
                  onChange={e => setEditingUser({ ...editingUser, designation: e.target.value })}
                  className="w-full p-2 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg text-slate-900 dark:text-white"
                />
              </div>

              <div className="flex justify-end gap-2 pt-3 border-t border-slate-100 dark:border-slate-800">
                <button
                  type="button"
                  onClick={() => setEditingUser(null)}
                  className="px-3 py-1.5 text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-1.5 bg-[#FF6B00] hover:bg-[#e05e00] text-white font-semibold rounded-lg"
                >
                  Save Changes
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL: RESET PASSWORD */}
      {resettingUser && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-in fade-in duration-150">
          <div className="w-full max-w-md bg-white dark:bg-[#1E262B] rounded-xl shadow-2xl border border-slate-200 dark:border-slate-800 p-6 space-y-4 text-xs">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                Reset Password for {resettingUser.name}
              </h3>
              <button onClick={() => setResettingUser(null)} className="text-slate-400">
                <X className="w-4 h-4" />
              </button>
            </div>

            {resetSuccessNotice ? (
              <div className="py-4 text-center space-y-2">
                <CheckCircle2 className="w-8 h-8 text-emerald-500 mx-auto" />
                <p className="font-bold text-slate-900 dark:text-white">Password Reset Successfully</p>
                <p className="text-slate-500 text-[11px]">The new password has been securely hashed and updated in the user directory.</p>
              </div>
            ) : (
              <form onSubmit={handleResetPasswordSubmit} className="space-y-3">
                <p className="text-slate-500 dark:text-slate-400">
                  Enter any new password for <strong className="text-slate-800 dark:text-slate-200">{resettingUser.email}</strong>.
                </p>

                <div>
                  <label className="block text-slate-700 dark:text-slate-300 font-semibold mb-1">
                    New Password (Any Custom Password)
                  </label>
                  <input
                    type="text"
                    value={newPasswordInput}
                    onChange={e => setNewPasswordInput(e.target.value)}
                    required
                    placeholder="Enter any new password (e.g. MySecretPass@2026)"
                    className="w-full p-2 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg text-slate-900 dark:text-white font-mono"
                  />
                </div>

                <div className="flex justify-end gap-2 pt-3 border-t border-slate-100 dark:border-slate-800">
                  <button
                    type="button"
                    onClick={() => setResettingUser(null)}
                    className="px-3 py-1.5 text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-1.5 bg-[#FF6B00] hover:bg-[#e05e00] text-white font-semibold rounded-lg"
                  >
                    Update Password
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}

    </div>
  );
};
