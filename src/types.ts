export type UserRole = 'employee' | 'agent' | 'admin';

export type DepartmentType = 
  | 'IT Support' 
  | 'HR Support' 
  | 'Admin Support' 
  | 'Finance Support';

export type TicketPriority = 'Low' | 'Medium' | 'High' | 'Critical';

export type TicketStatus = 
  | 'New' 
  | 'Assigned' 
  | 'In Progress' 
  | 'Waiting for Employee' 
  | 'Resolved' 
  | 'Closed';

export interface User {
  id: string;
  name: string;
  email: string;
  department: DepartmentType | 'Architecture' | 'Executive Office' | 'BIM & Computation';
  role: UserRole;
  employeeCode: string;
  designation: string;
  avatar?: string;
  phone?: string;
  location?: string;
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
  authorRole: UserRole;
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
}

export type KnowledgeCategory = 
  | 'IT Guides' 
  | 'HR Policies' 
  | 'Admin Guidelines' 
  | 'Company Procedures';

export interface KnowledgeArticle {
  id: string;
  title: string;
  category: KnowledgeCategory;
  excerpt: string;
  content: string;
  tags: string[];
  views: number;
  helpfulCount: number;
  updatedAt: string;
  readTimeMinutes: number;
  featured?: boolean;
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
