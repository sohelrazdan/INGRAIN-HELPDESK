import { User, AppRole, RoleDefinition, Permission, ActivityLog, LoginHistoryEntry, DepartmentType } from '../types';
import { hashPassword, verifyPassword } from './crypto';

export const SYSTEM_PERMISSIONS: Permission[] = [
  { id: 'perm_ticket_create', name: 'Create Requests', category: 'Tickets', description: 'Raise and submit support tickets' },
  { id: 'perm_ticket_view_own', name: 'View Own Requests', category: 'Tickets', description: 'Track tickets submitted by self' },
  { id: 'perm_ticket_view_dept', name: 'View Department Queue', category: 'Tickets', description: 'Access tickets assigned to agent department' },
  { id: 'perm_ticket_view_all', name: 'View All Tickets', category: 'Tickets', description: 'Access global ticket registry across all departments' },
  { id: 'perm_ticket_update_status', name: 'Update Ticket Status', category: 'Tickets', description: 'Transition tickets between New, In Progress, Resolved, Closed' },
  { id: 'perm_ticket_internal_notes', name: 'Add Internal Notes', category: 'Tickets', description: 'Write confidential department notes hidden from requester' },
  { id: 'perm_ticket_assign', name: 'Assign Tickets', category: 'Tickets', description: 'Assign tickets to team members' },
  { id: 'perm_users_manage', name: 'Manage Users', category: 'Users', description: 'Create, edit, reset passwords, and disable accounts' },
  { id: 'perm_roles_manage', name: 'Manage Roles & Permissions', category: 'Security', description: 'Configure RBAC permissions matrix' },
  { id: 'perm_logs_view', name: 'View Audit & Login Logs', category: 'Security', description: 'Inspect system activity logs and login history' },
  { id: 'perm_reports_view', name: 'View Executive Analytics', category: 'Reports', description: 'Access management performance dashboard and KPI matrix' },
  { id: 'perm_system_config', name: 'System Configuration', category: 'System', description: 'Configure SLA hours, routing policies, and backup data' }
];

export const SYSTEM_ROLES: RoleDefinition[] = [
  {
    id: 'role_super_admin',
    name: 'Super Admin',
    description: 'Full enterprise control: manage users, configure permissions, view all data & system logs.',
    permissions: SYSTEM_PERMISSIONS.map(p => p.id),
    isSystemRole: true
  },
  {
    id: 'role_it_agent',
    name: 'IT Support Agent',
    description: 'Manage, assign, and resolve IT workstation, software, VPN, and network support requests.',
    permissions: [
      'perm_ticket_create',
      'perm_ticket_view_own',
      'perm_ticket_view_dept',
      'perm_ticket_update_status',
      'perm_ticket_internal_notes',
      'perm_ticket_assign'
    ],
    isSystemRole: true
  },
  {
    id: 'role_hr_agent',
    name: 'HR Support Agent',
    description: 'Process employee leave applications, salary queries, attendance, and HR policies.',
    permissions: [
      'perm_ticket_create',
      'perm_ticket_view_own',
      'perm_ticket_view_dept',
      'perm_ticket_update_status',
      'perm_ticket_internal_notes',
      'perm_ticket_assign'
    ],
    isSystemRole: true
  },
  {
    id: 'role_admin_agent',
    name: 'Admin Support Agent',
    description: 'Oversee facilities, stationery, office maintenance, travel requests, and plotter services.',
    permissions: [
      'perm_ticket_create',
      'perm_ticket_view_own',
      'perm_ticket_view_dept',
      'perm_ticket_update_status',
      'perm_ticket_internal_notes',
      'perm_ticket_assign'
    ],
    isSystemRole: true
  },
  {
    id: 'role_finance_agent',
    name: 'Finance Support Agent',
    description: 'Review site visit expense claims, invoice queries, payment status, and vendor disbursements.',
    permissions: [
      'perm_ticket_create',
      'perm_ticket_view_own',
      'perm_ticket_view_dept',
      'perm_ticket_update_status',
      'perm_ticket_internal_notes',
      'perm_ticket_assign'
    ],
    isSystemRole: true
  },
  {
    id: 'role_contracts_agent',
    name: 'Contracts Support Agent',
    description: 'Process and review client proposals, contract documentation, legal review, and commercial agreements.',
    permissions: [
      'perm_ticket_create',
      'perm_ticket_view_own',
      'perm_ticket_view_dept',
      'perm_ticket_update_status',
      'perm_ticket_internal_notes',
      'perm_ticket_assign'
    ],
    isSystemRole: true
  },
  {
    id: 'role_travel_agent',
    name: 'Travel Desk Agent',
    description: 'Process flight tickets, hotel reservations, train bookings, site visit travel, visa, and per diem settlements.',
    permissions: [
      'perm_ticket_create',
      'perm_ticket_view_own',
      'perm_ticket_view_dept',
      'perm_ticket_update_status',
      'perm_ticket_internal_notes',
      'perm_ticket_assign'
    ],
    isSystemRole: true
  },
  {
    id: 'role_employee',
    name: 'Employee',
    description: 'Standard studio staff. Can raise support requests and track personal tickets.',
    permissions: [
      'perm_ticket_create',
      'perm_ticket_view_own'
    ],
    isSystemRole: true
  }
];

// Pre-computed SHA-256 password hash for 'Ingrain@2026' with salt 'ingrain_helpdesk_auth_salt_2026'
// Computed via crypto.subtle.digest:
export const DEFAULT_PASSWORD_HASH = '474cbfad1356fc8328cb0f74a0bb28795b608a0d0d869fe8fe01bf001ca7d8c4';
export const ADMIN_PASSWORD_HASH = '1cb2e6f436d4f61f76d29994c92ae4943fcf8e30b6214041d8e17b8f9e612984'; // 'Admin@2026'

export const INITIAL_DATABASE_USERS: User[] = [
  {
    id: 'usr_dir_001',
    name: 'Rajesh Verma',
    email: 'admin@ingrain.co',
    passwordHash: ADMIN_PASSWORD_HASH,
    employeeCode: 'ING-DIR-001',
    department: 'Executive Office',
    designation: 'Director of Practice & IT Systems',
    role: 'Super Admin',
    status: 'Active',
    createdDate: '2026-01-15T09:00:00.000Z',
    phone: '+91 98200 10001',
    location: 'Directorate Suite'
  },
  {
    id: 'usr_dir_002',
    name: 'Rajesh Verma',
    email: 'rajesh.verma@ingrain.co',
    passwordHash: DEFAULT_PASSWORD_HASH,
    employeeCode: 'ING-DIR-002',
    department: 'Executive Office',
    designation: 'Managing Principal',
    role: 'Super Admin',
    status: 'Active',
    createdDate: '2026-01-15T09:00:00.000Z',
    phone: '+91 98200 10001',
    location: 'Directorate Suite'
  },
  {
    id: 'usr_it_sohel',
    name: 'Sohel Shaikh',
    email: 'sohel.shaikh@ingrain.co',
    passwordHash: DEFAULT_PASSWORD_HASH,
    employeeCode: 'ING-IT-001',
    department: 'IT Support',
    designation: 'Lead IT Systems Specialist',
    role: 'IT Support Agent',
    status: 'Active',
    createdDate: '2026-02-01T10:00:00.000Z',
    phone: '+91 98112 33490',
    location: 'IT Operations Lab'
  },
  {
    id: 'usr_it_mumbai',
    name: 'Ingrain IT Support (Mumbai)',
    email: 'ingrain.mumbai@gmail.com',
    passwordHash: DEFAULT_PASSWORD_HASH,
    employeeCode: 'ING-IT-002',
    department: 'IT Support',
    designation: 'Lead IT Systems Administrator',
    role: 'IT Support Agent',
    status: 'Active',
    createdDate: '2026-02-01T10:00:00.000Z',
    phone: '+91 98200 99887',
    location: 'Mumbai IT Command Center'
  },
  {
    id: 'usr_it_generic',
    name: 'IT Support Helpdesk',
    email: 'itsupport@ingrain.co',
    passwordHash: DEFAULT_PASSWORD_HASH,
    employeeCode: 'ING-IT-003',
    department: 'IT Support',
    designation: 'Central IT Support Desk',
    role: 'IT Support Agent',
    status: 'Active',
    createdDate: '2026-02-01T10:00:00.000Z',
    phone: '+91 98200 99888',
    location: 'IT Operations Lab'
  },
  {
    id: 'usr_adm_keshav',
    name: 'Keshav Ramane',
    email: 'keshav.ramane@ingrain.co',
    passwordHash: DEFAULT_PASSWORD_HASH,
    employeeCode: 'ING-ADM-001',
    department: 'Admin Support',
    designation: 'Lead Facilities & Studio Admin',
    role: 'Admin Support Agent',
    status: 'Active',
    createdDate: '2026-02-01T10:00:00.000Z',
    phone: '+91 99201 88203',
    location: 'Studio Facilities Desk'
  },
  {
    id: 'usr_hr_nivas',
    name: 'Nivas Camalavarttane',
    email: 'nivas.c@ingrain.co',
    passwordHash: DEFAULT_PASSWORD_HASH,
    employeeCode: 'ING-HR-001',
    department: 'HR Support',
    designation: 'Lead HR Operations Partner',
    role: 'HR Support Agent',
    status: 'Active',
    createdDate: '2026-02-01T10:00:00.000Z',
    phone: '+91 97230 45112',
    location: 'People Operations Suite'
  },
  {
    id: 'usr_hr_mohini',
    name: 'Mohini Shingote',
    email: 'mohini.s@ingrain.co',
    passwordHash: DEFAULT_PASSWORD_HASH,
    employeeCode: 'ING-HR-002',
    department: 'HR Support',
    designation: 'HR Executive & People Operations',
    role: 'HR Support Agent',
    status: 'Active',
    createdDate: '2026-02-15T10:00:00.000Z',
    phone: '+91 97230 45113',
    location: 'People Operations Suite'
  },
  {
    id: 'usr_fin_sachin',
    name: 'Sachin Jachak',
    email: 'sachin.j@ingrain.co',
    passwordHash: DEFAULT_PASSWORD_HASH,
    employeeCode: 'ING-FIN-001',
    department: 'Finance Support',
    designation: 'Lead Financial Controller',
    role: 'Finance Support Agent',
    status: 'Active',
    createdDate: '2026-02-01T10:00:00.000Z',
    phone: '+91 98334 50221',
    location: 'Accounts & Finance Suite'
  },
  {
    id: 'usr_fin_parag',
    name: 'Parag Kurhade',
    email: 'parag.k@ingrain.co',
    passwordHash: DEFAULT_PASSWORD_HASH,
    employeeCode: 'ING-FIN-002',
    department: 'Finance Support',
    designation: 'Senior Accounts & Expense Executive',
    role: 'Finance Support Agent',
    status: 'Active',
    createdDate: '2026-02-15T10:00:00.000Z',
    phone: '+91 98334 50222',
    location: 'Accounts & Finance Suite'
  },
  {
    id: 'usr_emp_01',
    name: 'Ananya Rao',
    email: 'ananya.rao@ingrain.co',
    passwordHash: DEFAULT_PASSWORD_HASH,
    employeeCode: 'ING-EMP-104',
    department: 'Architecture',
    designation: 'Senior Project Architect',
    role: 'Employee',
    status: 'Active',
    createdDate: '2026-01-20T11:00:00.000Z',
    phone: '+91 98201 44521',
    location: 'Mumbai Studio (Floor 4)'
  },
  {
    id: 'usr_emp_02',
    name: 'Sameer Joshi',
    email: 'sameer.joshi@ingrain.co',
    passwordHash: DEFAULT_PASSWORD_HASH,
    employeeCode: 'ING-EMP-182',
    department: 'Architecture',
    designation: 'Architect & Computational Designer',
    role: 'Employee',
    status: 'Active',
    createdDate: '2026-03-01T11:00:00.000Z',
    phone: '+91 98402 11209',
    location: 'Mumbai Studio (Floor 3)'
  },
  {
    id: 'usr_emp_rahul',
    name: 'Rahul Sharma',
    email: 'rahul@gmail.com',
    passwordHash: '112f8ee19a686ca800cc03c0f4202a6f0b18702bf73369a5fe2b484d50b2cc52', // 'Rahul@123'
    employeeCode: 'ING-EMP-201',
    department: 'Architecture',
    designation: 'Architectural Consultant',
    role: 'Employee',
    status: 'Active',
    createdDate: '2026-03-10T10:00:00.000Z',
    phone: '+91 98111 22334',
    location: 'Remote Consultant'
  },
  {
    id: 'usr_emp_sarah',
    name: 'Sarah Chen',
    email: 'sarah.chen@outlook.com',
    passwordHash: DEFAULT_PASSWORD_HASH, // 'Ingrain@2026'
    employeeCode: 'ING-EMP-202',
    department: 'Architecture',
    designation: 'Parametric Design Lead',
    role: 'Employee',
    status: 'Active',
    createdDate: '2026-03-12T10:00:00.000Z',
    phone: '+1 415 555 0192',
    location: 'Design Technology Studio'
  },
  {
    id: 'usr_org_helpdesk',
    name: 'Ingrain Central Helpdesk',
    email: 'helpdesk@ingrainarchitects.com',
    passwordHash: ADMIN_PASSWORD_HASH,
    employeeCode: 'ING-DESK-001',
    department: 'IT Support',
    designation: 'Central Helpdesk Administration',
    role: 'Super Admin',
    status: 'Active',
    createdDate: '2026-01-10T09:00:00.000Z',
    phone: '+91 22 6120 4000',
    location: 'Central Operations'
  },
  {
    id: 'usr_org_it',
    name: 'IT Support Services',
    email: 'it@ingrainarchitects.com',
    passwordHash: DEFAULT_PASSWORD_HASH,
    employeeCode: 'ING-IT-010',
    department: 'IT Support',
    designation: 'Enterprise IT Systems Desk',
    role: 'IT Support Agent',
    status: 'Active',
    createdDate: '2026-01-10T09:00:00.000Z',
    phone: '+91 98112 33490',
    location: 'IT Operations Lab'
  },
  {
    id: 'usr_org_sohel_s',
    name: 'Sohel Shaikh',
    email: 'sohel.s@ingrainarchitects.com',
    passwordHash: DEFAULT_PASSWORD_HASH,
    employeeCode: 'ING-IT-011',
    department: 'IT Support',
    designation: 'Lead IT Systems Specialist',
    role: 'IT Support Agent',
    status: 'Active',
    createdDate: '2026-01-10T09:00:00.000Z',
    phone: '+91 98112 33490',
    location: 'IT Operations Lab'
  },
  {
    id: 'usr_org_admin',
    name: 'Administrative Services Desk',
    email: 'admin@ingrainarchitects.com',
    passwordHash: ADMIN_PASSWORD_HASH,
    employeeCode: 'ING-ADM-010',
    department: 'Admin Support',
    designation: 'Head of Administrative Operations',
    role: 'Admin Support Agent',
    status: 'Active',
    createdDate: '2026-01-10T09:00:00.000Z',
    phone: '+91 22 6120 4001',
    location: 'Studio Facilities Desk'
  },
  {
    id: 'usr_org_hr',
    name: 'HR Operations Desk',
    email: 'hr@ingrainarchitects.com',
    passwordHash: DEFAULT_PASSWORD_HASH,
    employeeCode: 'ING-HR-010',
    department: 'HR Support',
    designation: 'People & Culture Lead',
    role: 'HR Support Agent',
    status: 'Active',
    createdDate: '2026-01-10T09:00:00.000Z',
    phone: '+91 97230 45112',
    location: 'People Operations Suite'
  },
  {
    id: 'usr_org_mohini',
    name: 'Mohini Shingote',
    email: 'mohini@ingrainarchitects.com',
    passwordHash: DEFAULT_PASSWORD_HASH,
    employeeCode: 'ING-HR-011',
    department: 'HR Support',
    designation: 'Senior HR Operations Executive',
    role: 'HR Support Agent',
    status: 'Active',
    createdDate: '2026-01-10T09:00:00.000Z',
    phone: '+91 97230 45113',
    location: 'People Operations Suite'
  },
  {
    id: 'usr_org_accounts',
    name: 'Accounts & Commercials Desk',
    email: 'accounts@ingrainarchitects.com',
    passwordHash: DEFAULT_PASSWORD_HASH,
    employeeCode: 'ING-FIN-010',
    department: 'Finance Support',
    designation: 'Commercial Accounts & Disbursements Lead',
    role: 'Finance Support Agent',
    status: 'Active',
    createdDate: '2026-01-10T09:00:00.000Z',
    phone: '+91 98334 50221',
    location: 'Accounts & Finance Suite'
  },
  {
    id: 'usr_org_parag',
    name: 'Parag Kurhade',
    email: 'parag@ingrainarchitects.com',
    passwordHash: DEFAULT_PASSWORD_HASH,
    employeeCode: 'ING-FIN-011',
    department: 'Finance Support',
    designation: 'Senior Financial Controller',
    role: 'Finance Support Agent',
    status: 'Active',
    createdDate: '2026-01-10T09:00:00.000Z',
    phone: '+91 98334 50222',
    location: 'Accounts & Finance Suite'
  },
  {
    id: 'usr_org_contracts',
    name: 'Contracts & Legal Team',
    email: 'contracts@ingrainarchitects.com',
    passwordHash: DEFAULT_PASSWORD_HASH,
    employeeCode: 'ING-CNT-001',
    department: 'Contracts',
    designation: 'Commercial Contracts & Proposals Manager',
    role: 'Contracts Support Agent',
    status: 'Active',
    createdDate: '2026-01-10T09:00:00.000Z',
    phone: '+91 22 6120 4005',
    location: 'Contracts & Legal Division'
  },
  {
    id: 'usr_trv_pooja',
    name: 'Pooja Sharma',
    email: 'pooja.s@ingrain.co',
    passwordHash: DEFAULT_PASSWORD_HASH,
    employeeCode: 'ING-TRV-001',
    department: 'Travel Desk',
    designation: 'Lead Corporate Travel & Logistics Partner',
    role: 'Travel Desk Agent',
    status: 'Active',
    createdDate: '2026-02-01T10:00:00.000Z',
    phone: '+91 98205 66712',
    location: 'Corporate Travel Desk'
  },
  {
    id: 'usr_org_travel',
    name: 'Travel Desk Services',
    email: 'travel@ingrainarchitects.com',
    passwordHash: DEFAULT_PASSWORD_HASH,
    employeeCode: 'ING-TRV-010',
    department: 'Travel Desk',
    designation: 'Central Travel Desk Coordinator',
    role: 'Travel Desk Agent',
    status: 'Active',
    createdDate: '2026-01-10T09:00:00.000Z',
    phone: '+91 22 6120 4006',
    location: 'Corporate Travel Desk'
  }
];

export const INITIAL_ACTIVITY_LOGS: ActivityLog[] = [
  {
    id: 'act_01',
    timestamp: '2026-09-30T09:15:00.000Z',
    userId: 'usr_it_sohel',
    userName: 'Sohel Shaikh',
    userRole: 'IT Support Agent',
    action: 'Status Updated',
    target: 'ING-2026-00042',
    details: 'Changed status from Assigned to In Progress for Lumion GPU crash',
    ipAddress: '192.168.1.45',
    type: 'ticket'
  },
  {
    id: 'act_02',
    timestamp: '2026-09-30T07:45:00.000Z',
    userId: 'usr_emp_01',
    userName: 'Ananya Rao',
    userRole: 'Employee',
    action: 'Ticket Created',
    target: 'ING-2026-00039',
    details: 'Submitted A0 Plotter paper jam ticket',
    ipAddress: '192.168.1.104',
    type: 'ticket'
  },
  {
    id: 'act_03',
    timestamp: '2026-09-29T16:00:00.000Z',
    userId: 'usr_dir_001',
    userName: 'Rajesh Verma',
    userRole: 'Super Admin',
    action: 'User Permissions Audited',
    target: 'SYSTEM_ROLES',
    details: 'Verified RBAC role assignments across IT, HR, Admin and Finance',
    ipAddress: '192.168.1.10',
    type: 'security'
  }
];

export const INITIAL_LOGIN_HISTORY: LoginHistoryEntry[] = [
  {
    id: 'log_01',
    userId: 'usr_it_sohel',
    email: 'sohel.shaikh@ingrain.co',
    timestamp: '2026-09-30T08:00:15.000Z',
    status: 'Success',
    ipAddress: '192.168.1.45',
    deviceInfo: 'Chrome 128 / Windows 11 Workstation'
  },
  {
    id: 'log_02',
    userId: 'usr_emp_01',
    email: 'ananya.rao@ingrain.co',
    timestamp: '2026-09-30T07:30:22.000Z',
    status: 'Success',
    ipAddress: '192.168.1.104',
    deviceInfo: 'Safari 18 / macOS Sonoma'
  },
  {
    id: 'log_03',
    userId: 'usr_dir_001',
    email: 'admin@ingrain.co',
    timestamp: '2026-09-29T15:45:10.000Z',
    status: 'Success',
    ipAddress: '192.168.1.10',
    deviceInfo: 'Edge 128 / Windows 11 Enterprise'
  },
  {
    id: 'log_04',
    userId: 'usr_emp_rahul',
    email: 'rahul@gmail.com',
    timestamp: '2026-09-29T14:10:00.000Z',
    status: 'Success',
    ipAddress: '192.168.1.155',
    deviceInfo: 'Chrome 128 / macOS'
  },
  {
    id: 'log_05',
    email: 'unknown.user@externaldomain.com',
    timestamp: '2026-09-29T12:14:00.000Z',
    status: 'Failed',
    ipAddress: '192.168.1.88',
    deviceInfo: 'Firefox 130 / Linux',
    reason: 'Account not found in organizational directory'
  }
];
