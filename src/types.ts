export type AppRole = 
  | 'Super Admin' 
  | 'IT Support Agent' 
  | 'HR Support Agent' 
  | 'Admin Support Agent' 
  | 'Finance Support Agent' 
  | 'Contracts Support Agent' 
  | 'Travel Desk Agent'
  | 'Employee';

export type UserRole = 'employee' | 'agent' | 'admin';

export type UserStatus = 'Active' | 'Inactive';

export type DepartmentType = 
  | 'IT Support' 
  | 'HR Support' 
  | 'Admin Support' 
  | 'Finance Support'
  | 'Contracts'
  | 'Travel Desk';

export type TicketPriority = 'Low' | 'Medium' | 'High' | 'Critical';

export type TicketStatus = 
  | 'New' 
  | 'Assigned' 
  | 'In Progress' 
  | 'Waiting for Employee' 
  | 'Waiting for Vendor'
  | 'On Hold'
  | 'Resolved' 
  | 'Closed'
  | 'Reopened';

export interface User {
  id: string; // User ID
  name: string; // Employee Name
  email: string;
  passwordHash?: string; // Securely hashed/encrypted password
  employeeCode: string;
  department: DepartmentType | 'Architecture' | 'Executive Office' | 'BIM & Computation' | string;
  designation: string;
  role: AppRole;
  status: UserStatus;
  createdDate: string;
  lastLogin?: string;
  avatar?: string;
  phone?: string;
  mobileNumber?: string;
  location?: string;
  forcePasswordChange?: boolean;
  permissions?: string[];
}

export interface RoleDefinition {
  id: string;
  name: AppRole;
  description: string;
  permissions: string[];
  isSystemRole: boolean;
}

export interface Permission {
  id: string;
  name: string;
  category: 'Tickets' | 'Users' | 'Departments' | 'Reports' | 'Security' | 'System';
  description: string;
}

export interface ActivityLog {
  id: string;
  timestamp: string;
  userId: string;
  userName: string;
  userRole: string;
  action: string;
  target: string;
  details: string;
  ipAddress?: string;
  type: 'auth' | 'ticket' | 'user_management' | 'security' | 'system';
}

export interface LoginHistoryEntry {
  id: string;
  userId?: string;
  email: string;
  timestamp: string;
  status: 'Success' | 'Failed';
  ipAddress: string;
  deviceInfo: string;
  reason?: string;
}

export interface TicketAttachment {
  id: string;
  name: string;
  size: string;
  type: string;
  url?: string;
  uploadedAt: string;
  uploadedBy?: string;
}

export interface TicketComment {
  id: string;
  ticketId: string;
  authorId: string;
  authorName: string;
  authorRole: string;
  authorDepartment?: string;
  isInternalNote: boolean;
  content: string;
  createdAt: string;
  attachments?: TicketAttachment[];
}

export interface AuditEntry {
  id: string;
  timestamp: string;
  actorName: string;
  actorRole: string;
  action: string;
  details: string;
}

export interface Ticket {
  id: string; // e.g. ING-2026-00042
  employeeId: string;
  employeeName: string;
  employeeEmail: string;
  employeeCode: string;
  department: DepartmentType;
  category: string;
  priority: TicketPriority;
  status: TicketStatus;
  subject: string;
  description: string;
  assignedTo?: {
    id: string;
    name: string;
    email: string;
    department: DepartmentType;
  };
  createdAt: string;
  updatedAt: string;
  resolvedAt?: string;
  closedAt?: string;
  resolutionNotes?: string;
  attachments: TicketAttachment[];
  comments: TicketComment[];
  auditLog: AuditEntry[];
  satisfactionRating?: number; // 1 to 5
  issue_category?: string;
  issue_keywords?: string[];
  AI_detected_topic?: string;
}

export type KnowledgeCategory = 
  | 'IT Support'
  | 'HR Policies'
  | 'Admin Support'
  | 'Finance Queries'
  | 'Project Related Queries'
  | 'Software Guides'
  | 'Company Processes'
  | 'General FAQs'
  | 'IT Guides' 
  | 'Admin Guidelines' 
  | 'Company Procedures';

export interface KnowledgeArticle {
  id: string;
  title: string;
  question: string;
  shortDescription: string;
  excerpt?: string;
  answer: string;
  content: string;
  steps?: string[];
  attachments?: TicketAttachment[];
  relatedArticleIds?: string[];
  category: KnowledgeCategory;
  tags: string[];
  createdBy: string;
  updatedDate: string;
  updatedAt?: string;
  views: number;
  helpfulCount: number;
  notHelpfulCount: number;
  readTimeMinutes: number;
  featured?: boolean;
}

export interface FAQSuggestion {
  id: string;
  questionText: string;
  frequencyCount: number;
  similarQueries: string[];
  status: 'pending' | 'approved' | 'rejected';
  approvedBy?: string;
  category: KnowledgeCategory;
  suggestedAnswer?: string;
  suggestedSteps?: string[];
  createdAt: string;
}

export interface SearchHistoryEntry {
  id: string;
  userId: string;
  searchText: string;
  timestamp: string;
  resultFound: boolean;
}

export interface ResourcePermissionMatrix {
  resource: 'Tickets' | 'Users' | 'Reports' | 'Knowledge Base' | 'Departments' | 'System';
  view: boolean;
  create: boolean;
  edit: boolean;
  delete: boolean;
}

export interface AppNotification {
  id: string;
  userId: string;
  ticketId?: string;
  title: string;
  message: string;
  type: 'created' | 'assigned' | 'in_progress' | 'resolved' | 'closed' | 'comment' | 'system';
  isRead: boolean;
  createdAt: string;
  emailSubject?: string;
  emailSnippet?: string;
}

export interface DepartmentSummary {
  name: DepartmentType;
  icon: string;
  leadAgent: string;
  slaTargetHours: number;
  categories: string[];
  description: string;
}
