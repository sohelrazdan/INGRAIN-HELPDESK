import React, { createContext, useContext, useState, useEffect } from 'react';
import { 
  User, 
  Ticket, 
  TicketStatus, 
  TicketPriority, 
  KnowledgeArticle, 
  AppNotification, 
  DepartmentSummary, 
  DepartmentType,
  TicketAttachment,
  AuditEntry,
  KnowledgeCategory
} from '../types';
import { 
  INITIAL_USERS, 
  INITIAL_TICKETS, 
  INITIAL_ARTICLES, 
  INITIAL_NOTIFICATIONS, 
  INITIAL_DEPARTMENTS 
} from '../data/mockData';

interface SystemSettings {
  autoAssignmentEnabled: boolean;
  emailNotificationsEnabled: boolean;
  slaBreachAlertsEnabled: boolean;
  satisfactionSurveyEnabled: boolean;
  companyName: string;
  supportEmailDomain: string;
  maxAttachmentSizeMB: number;
}

interface HelpDeskContextType {
  currentUser: User;
  setCurrentUser: (user: User) => void;
  users: User[];
  tickets: Ticket[];
  articles: KnowledgeArticle[];
  notifications: AppNotification[];
  departments: DepartmentSummary[];
  systemSettings: SystemSettings;
  darkMode: boolean;
  toggleDarkMode: () => void;
  
  // Ticket actions
  createTicket: (data: {
    department: DepartmentType;
    category: string;
    priority: TicketPriority;
    subject: string;
    description: string;
    attachments?: TicketAttachment[];
  }) => Ticket;
  
  updateTicketStatus: (ticketId: string, status: TicketStatus, notes?: string) => void;
  assignTicket: (ticketId: string, agentId: string) => void;
  updateTicketPriority: (ticketId: string, priority: TicketPriority) => void;
  addComment: (ticketId: string, content: string, isInternalNote: boolean, attachments?: TicketAttachment[]) => void;
  rateTicket: (ticketId: string, rating: number) => void;
  closeTicket: (ticketId: string, feedback?: string) => void;
  
  // Knowledge Base actions
  markArticleHelpful: (articleId: string) => void;
  createArticle: (data: {
    title: string;
    category: KnowledgeCategory;
    excerpt: string;
    content: string;
    tags: string[];
  }) => void;
  
  // Notification & Email actions
  markNotificationRead: (notificationId: string) => void;
  markAllNotificationsRead: () => void;
  activeEmailModal: AppNotification | null;
  setActiveEmailModal: (notif: AppNotification | null) => void;
  
  // Admin management
  addUser: (userData: Omit<User, 'id'>) => void;
  updateUser: (id: string, userData: Partial<User>) => void;
  deleteUser: (id: string) => void;
  addCategoryToDepartment: (deptName: DepartmentType, category: string) => void;
  updateDepartmentSla: (deptName: DepartmentType, slaHours: number) => void;
  updateSystemSettings: (newSettings: Partial<SystemSettings>) => void;
  exportData: (format: 'json' | 'csv') => void;
  resetAllData: () => void;
}

const STORAGE_KEYS = {
  CURRENT_USER: 'ingrain_helpdesk_current_user_v2',
  USERS: 'ingrain_helpdesk_users_v2',
  TICKETS: 'ingrain_helpdesk_tickets_v2',
  ARTICLES: 'ingrain_helpdesk_articles_v2',
  NOTIFICATIONS: 'ingrain_helpdesk_notifications_v2',
  DEPARTMENTS: 'ingrain_helpdesk_departments_v2',
  SETTINGS: 'ingrain_helpdesk_settings_v2',
  DARK_MODE: 'ingrain_helpdesk_dark_mode_v2'
};

const DEFAULT_SETTINGS: SystemSettings = {
  autoAssignmentEnabled: true,
  emailNotificationsEnabled: true,
  slaBreachAlertsEnabled: true,
  satisfactionSurveyEnabled: true,
  companyName: 'Ingrain Architects',
  supportEmailDomain: 'ingrainarchitects.com',
  maxAttachmentSizeMB: 25
};

const HelpDeskContext = createContext<HelpDeskContextType | undefined>(undefined);

export const HelpDeskProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Load initial states from localStorage with fallbacks
  const [users, setUsers] = useState<User[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.USERS);
      return saved ? JSON.parse(saved) : INITIAL_USERS;
    } catch {
      return INITIAL_USERS;
    }
  });

  const [currentUser, setCurrentUserState] = useState<User>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.CURRENT_USER);
      if (saved) return JSON.parse(saved);
      return INITIAL_USERS[0]; // Default to Ananya Rao (Senior Architect / Employee)
    } catch {
      return INITIAL_USERS[0];
    }
  });

  const [tickets, setTickets] = useState<Ticket[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.TICKETS);
      return saved ? JSON.parse(saved) : INITIAL_TICKETS;
    } catch {
      return INITIAL_TICKETS;
    }
  });

  const [articles, setArticles] = useState<KnowledgeArticle[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.ARTICLES);
      return saved ? JSON.parse(saved) : INITIAL_ARTICLES;
    } catch {
      return INITIAL_ARTICLES;
    }
  });

  const [notifications, setNotifications] = useState<AppNotification[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.NOTIFICATIONS);
      return saved ? JSON.parse(saved) : INITIAL_NOTIFICATIONS;
    } catch {
      return INITIAL_NOTIFICATIONS;
    }
  });

  const [departments, setDepartments] = useState<DepartmentSummary[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.DEPARTMENTS);
      return saved ? JSON.parse(saved) : INITIAL_DEPARTMENTS;
    } catch {
      return INITIAL_DEPARTMENTS;
    }
  });

  const [systemSettings, setSystemSettings] = useState<SystemSettings>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.SETTINGS);
      return saved ? JSON.parse(saved) : DEFAULT_SETTINGS;
    } catch {
      return DEFAULT_SETTINGS;
    }
  });

  const [darkMode, setDarkMode] = useState<boolean>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.DARK_MODE);
      return saved ? JSON.parse(saved) : false;
    } catch {
      return false;
    }
  });

  const [activeEmailModal, setActiveEmailModal] = useState<AppNotification | null>(null);

  // Sync to localStorage
  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(users));
  }, [users]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.CURRENT_USER, JSON.stringify(currentUser));
  }, [currentUser]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.TICKETS, JSON.stringify(tickets));
  }, [tickets]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.ARTICLES, JSON.stringify(articles));
  }, [articles]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.NOTIFICATIONS, JSON.stringify(notifications));
  }, [notifications]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.DEPARTMENTS, JSON.stringify(departments));
  }, [departments]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify(systemSettings));
  }, [systemSettings]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.DARK_MODE, JSON.stringify(darkMode));
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  const toggleDarkMode = () => setDarkMode(prev => !prev);

  const setCurrentUser = (user: User) => {
    setCurrentUserState(user);
  };

  // Helper to generate next sequential ticket ID
  const generateTicketId = () => {
    const existingIds = tickets
      .map(t => {
        const match = t.id.match(/ING-\d{4}-(\d+)/);
        return match ? parseInt(match[1], 10) : 0;
      })
      .filter(n => !isNaN(n));
    const nextSeq = existingIds.length > 0 ? Math.max(...existingIds) + 1 : 43;
    const padded = String(nextSeq).padStart(5, '0');
    const year = new Date().getFullYear();
    return `ING-${year}-${padded}`;
  };

  // Create ticket with auto-assignment and notification
  const createTicket = (data: {
    department: DepartmentType;
    category: string;
    priority: TicketPriority;
    subject: string;
    description: string;
    attachments?: TicketAttachment[];
  }): Ticket => {
    const ticketId = generateTicketId();
    const now = new Date().toISOString();

    // Auto-assignment lookup
    const deptInfo = departments.find(d => d.name === data.department);
    const assignedAgent = users.find(u => u.role === 'agent' && u.department === data.department);

    const newTicket: Ticket = {
      id: ticketId,
      employeeId: currentUser.id,
      employeeName: currentUser.name,
      employeeEmail: currentUser.email,
      employeeCode: currentUser.employeeCode,
      department: data.department,
      category: data.category,
      priority: data.priority,
      status: assignedAgent ? 'Assigned' : 'New',
      subject: data.subject,
      description: data.description,
      assignedTo: assignedAgent ? {
        id: assignedAgent.id,
        name: assignedAgent.name,
        email: assignedAgent.email,
        department: assignedAgent.department as DepartmentType
      } : undefined,
      createdAt: now,
      updatedAt: now,
      attachments: data.attachments || [],
      comments: [],
      auditLog: [
        {
          id: `aud_${Date.now()}_1`,
          timestamp: now,
          actorName: currentUser.name,
          actorRole: currentUser.role === 'employee' ? 'Employee' : 'User',
          action: 'Ticket Created',
          details: `Ticket ${ticketId} raised under ${data.department} (${data.category})`
        }
      ]
    };

    if (assignedAgent) {
      newTicket.auditLog.push({
        id: `aud_${Date.now()}_2`,
        timestamp: now,
        actorName: 'System Engine',
        actorRole: 'System',
        action: 'Auto-Assigned',
        details: `Automatically routed to ${assignedAgent.name} (${data.department})`
      });
    }

    setTickets(prev => [newTicket, ...prev]);

    // Send confirmation notification to the employee
    const newNotif: AppNotification = {
      id: `notif_${Date.now()}`,
      userId: currentUser.id,
      ticketId: ticketId,
      title: `Ticket Created: ${ticketId}`,
      message: `Your ticket "${data.subject.substring(0, 45)}..." has been generated successfully and assigned to ${deptInfo?.name || 'the department team'}.`,
      type: 'created',
      isRead: false,
      createdAt: now,
      emailSubject: `[INGRAIN HelpDesk] Confirmation: Ticket ${ticketId} Created`,
      emailSnippet: `Your support request has been logged in the Ingrain HelpDesk system under ${data.department}. You can track live updates anytime.`
    };

    // If assigned, also notify the assigned agent
    let agentNotif: AppNotification | null = null;
    if (assignedAgent) {
      agentNotif = {
        id: `notif_${Date.now() + 1}`,
        userId: assignedAgent.id,
        ticketId: ticketId,
        title: `New Ticket Assigned: ${ticketId}`,
        message: `${currentUser.name} submitted a ${data.priority} priority request: "${data.subject.substring(0, 40)}..."`,
        type: 'assigned',
        isRead: false,
        createdAt: now,
        emailSubject: `[INGRAIN HelpDesk] New Assignment: ${ticketId} (${data.priority} Priority)`,
        emailSnippet: `A new ticket has been assigned to you from ${currentUser.name} (${currentUser.department}). SLA target is active.`
      };
    }

    setNotifications(prev => agentNotif ? [newNotif, agentNotif, ...prev] : [newNotif, ...prev]);

    return newTicket;
  };

  const updateTicketStatus = (ticketId: string, newStatus: TicketStatus, notes?: string) => {
    const now = new Date().toISOString();
    setTickets(prev => prev.map(t => {
      if (t.id !== ticketId) return t;

      const isResolving = newStatus === 'Resolved' && t.status !== 'Resolved';
      const isClosing = newStatus === 'Closed' && t.status !== 'Closed';

      const updatedAudit: AuditEntry = {
        id: `aud_${Date.now()}`,
        timestamp: now,
        actorName: currentUser.name,
        actorRole: currentUser.role.toUpperCase(),
        action: 'Status Changed',
        details: `Status transitioned from ${t.status} to ${newStatus}${notes ? ` - ${notes}` : ''}`
      };

      return {
        ...t,
        status: newStatus,
        updatedAt: now,
        resolvedAt: isResolving ? now : t.resolvedAt,
        closedAt: isClosing ? now : t.closedAt,
        resolutionNotes: notes || t.resolutionNotes,
        auditLog: [...t.auditLog, updatedAudit]
      };
    }));

    // Generate notifications
    const targetTicket = tickets.find(t => t.id === ticketId);
    if (!targetTicket) return;

    let notifType: AppNotification['type'] = 'in_progress';
    let notifTitle = `Ticket Update: ${ticketId}`;
    let emailSubject = `[INGRAIN HelpDesk] Update: ${ticketId} status changed to ${newStatus}`;

    if (newStatus === 'Resolved') {
      notifType = 'resolved';
      notifTitle = `Ticket Resolved: ${ticketId}`;
      emailSubject = `[INGRAIN HelpDesk] Resolved: Ticket ${ticketId}`;
    } else if (newStatus === 'Closed') {
      notifType = 'closed';
      notifTitle = `Ticket Closed: ${ticketId}`;
      emailSubject = `[INGRAIN HelpDesk] Closed: Ticket ${ticketId}`;
    }

    const notif: AppNotification = {
      id: `notif_${Date.now()}`,
      userId: targetTicket.employeeId,
      ticketId: ticketId,
      title: notifTitle,
      message: `${currentUser.name} updated the status of "${targetTicket.subject.substring(0, 40)}" to "${newStatus}".`,
      type: notifType,
      isRead: false,
      createdAt: now,
      emailSubject: emailSubject,
      emailSnippet: `The status of ticket ${ticketId} is now ${newStatus}. ${notes ? `Resolution note: ${notes}` : ''}`
    };

    setNotifications(prev => [notif, ...prev]);
  };

  const assignTicket = (ticketId: string, agentId: string) => {
    const agent = users.find(u => u.id === agentId);
    if (!agent) return;

    const now = new Date().toISOString();
    setTickets(prev => prev.map(t => {
      if (t.id !== ticketId) return t;

      return {
        ...t,
        status: t.status === 'New' ? 'Assigned' : t.status,
        updatedAt: now,
        assignedTo: {
          id: agent.id,
          name: agent.name,
          email: agent.email,
          department: agent.department as DepartmentType
        },
        auditLog: [
          ...t.auditLog,
          {
            id: `aud_${Date.now()}`,
            timestamp: now,
            actorName: currentUser.name,
            actorRole: currentUser.role.toUpperCase(),
            action: 'Ticket Reassigned',
            details: `Assigned to ${agent.name} (${agent.department})`
          }
        ]
      };
    }));

    // Send notifications to both agent and employee
    const targetTicket = tickets.find(t => t.id === ticketId);
    if (!targetTicket) return;

    const employeeNotif: AppNotification = {
      id: `notif_${Date.now()}`,
      userId: targetTicket.employeeId,
      ticketId: ticketId,
      title: `Ticket Assigned: ${ticketId}`,
      message: `Your request has been assigned to ${agent.name} (${agent.department}).`,
      type: 'assigned',
      isRead: false,
      createdAt: now,
      emailSubject: `[INGRAIN HelpDesk] Assigned: Ticket ${ticketId} assigned to ${agent.name}`,
      emailSnippet: `Your request has been assigned to ${agent.name}. You will be notified as work progresses.`
    };

    const agentNotif: AppNotification = {
      id: `notif_${Date.now() + 1}`,
      userId: agent.id,
      ticketId: ticketId,
      title: `Assignment: ${ticketId}`,
      message: `${currentUser.name} assigned ticket "${targetTicket.subject.substring(0, 35)}..." to you.`,
      type: 'assigned',
      isRead: false,
      createdAt: now,
      emailSubject: `[INGRAIN HelpDesk] Assigned to you: ${ticketId}`,
      emailSnippet: `You have been assigned ticket ${ticketId}. Employee: ${targetTicket.employeeName}.`
    };

    setNotifications(prev => [employeeNotif, agentNotif, ...prev]);
  };

  const updateTicketPriority = (ticketId: string, priority: TicketPriority) => {
    const now = new Date().toISOString();
    setTickets(prev => prev.map(t => {
      if (t.id !== ticketId) return t;
      return {
        ...t,
        priority,
        updatedAt: now,
        auditLog: [
          ...t.auditLog,
          {
            id: `aud_${Date.now()}`,
            timestamp: now,
            actorName: currentUser.name,
            actorRole: currentUser.role.toUpperCase(),
            action: 'Priority Updated',
            details: `Priority adjusted from ${t.priority} to ${priority}`
          }
        ]
      };
    }));
  };

  const addComment = (
    ticketId: string, 
    content: string, 
    isInternalNote: boolean, 
    attachments?: TicketAttachment[]
  ) => {
    const now = new Date().toISOString();
    const newComment = {
      id: `cm_${Date.now()}`,
      ticketId,
      authorId: currentUser.id,
      authorName: currentUser.name,
      authorRole: currentUser.role,
      authorDepartment: currentUser.department,
      isInternalNote,
      content,
      createdAt: now,
      attachments: attachments || []
    };

    setTickets(prev => prev.map(t => {
      if (t.id !== ticketId) return t;
      return {
        ...t,
        updatedAt: now,
        comments: [...t.comments, newComment],
        auditLog: [
          ...t.auditLog,
          {
            id: `aud_${Date.now()}`,
            timestamp: now,
            actorName: currentUser.name,
            actorRole: currentUser.role.toUpperCase(),
            action: isInternalNote ? 'Internal Note Added' : 'Public Reply Added',
            details: isInternalNote 
              ? 'Added an internal note visible only to department agents' 
              : `Added a response: "${content.substring(0, 35)}..."`
          }
        ]
      };
    }));

    // Send notification if it's a public comment
    if (!isInternalNote) {
      const targetTicket = tickets.find(t => t.id === ticketId);
      if (targetTicket) {
        const isFromEmployee = currentUser.id === targetTicket.employeeId;
        const recipientId = isFromEmployee 
          ? (targetTicket.assignedTo?.id || 'usr_it_sohel') 
          : targetTicket.employeeId;

        const notif: AppNotification = {
          id: `notif_${Date.now()}`,
          userId: recipientId,
          ticketId,
          title: `New Message on ${ticketId}`,
          message: `${currentUser.name}: "${content.substring(0, 50)}..."`,
          type: 'comment',
          isRead: false,
          createdAt: now,
          emailSubject: `[INGRAIN HelpDesk] New Message on ${ticketId}`,
          emailSnippet: `${currentUser.name} left a message on ${ticketId}: ${content}`
        };
        setNotifications(prev => [notif, ...prev]);
      }
    }
  };

  const rateTicket = (ticketId: string, rating: number) => {
    setTickets(prev => prev.map(t => {
      if (t.id !== ticketId) return t;
      return {
        ...t,
        satisfactionRating: rating,
        auditLog: [
          ...t.auditLog,
          {
            id: `aud_${Date.now()}`,
            timestamp: new Date().toISOString(),
            actorName: currentUser.name,
            actorRole: 'Employee',
            action: 'Satisfaction Rated',
            details: `Rated ${rating} out of 5 stars`
          }
        ]
      };
    }));
  };

  const closeTicket = (ticketId: string, feedback?: string) => {
    updateTicketStatus(ticketId, 'Closed', feedback || 'Closed by requester');
  };

  const markArticleHelpful = (articleId: string) => {
    setArticles(prev => prev.map(a => {
      if (a.id !== articleId) return a;
      return { ...a, helpfulCount: a.helpfulCount + 1 };
    }));
  };

  const createArticle = (data: {
    title: string;
    category: KnowledgeCategory;
    excerpt: string;
    content: string;
    tags: string[];
  }) => {
    const newArticle: KnowledgeArticle = {
      id: `kb_${Date.now()}`,
      title: data.title,
      category: data.category,
      excerpt: data.excerpt,
      content: data.content,
      tags: data.tags,
      views: 1,
      helpfulCount: 0,
      updatedAt: new Date().toISOString().split('T')[0],
      readTimeMinutes: Math.max(1, Math.ceil(data.content.split(/\s+/).length / 180))
    };
    setArticles(prev => [newArticle, ...prev]);
  };

  const markNotificationRead = (notificationId: string) => {
    setNotifications(prev => prev.map(n => n.id === notificationId ? { ...n, isRead: true } : n));
  };

  const markAllNotificationsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, isRead: true })));
  };

  const addUser = (userData: Omit<User, 'id'>) => {
    const newUser: User = {
      id: `usr_${Date.now()}`,
      ...userData
    };
    setUsers(prev => [...prev, newUser]);
  };

  const updateUser = (id: string, userData: Partial<User>) => {
    setUsers(prev => prev.map(u => u.id === id ? { ...u, ...userData } : u));
    if (currentUser.id === id) {
      setCurrentUser({ ...currentUser, ...userData });
    }
  };

  const deleteUser = (id: string) => {
    setUsers(prev => prev.filter(u => u.id !== id));
  };

  const addCategoryToDepartment = (deptName: DepartmentType, category: string) => {
    setDepartments(prev => prev.map(d => {
      if (d.name !== deptName) return d;
      if (d.categories.includes(category)) return d;
      return { ...d, categories: [...d.categories, category] };
    }));
  };

  const updateDepartmentSla = (deptName: DepartmentType, slaHours: number) => {
    setDepartments(prev => prev.map(d => {
      if (d.name !== deptName) return d;
      return { ...d, slaTargetHours: slaHours };
    }));
  };

  const updateSystemSettings = (newSettings: Partial<SystemSettings>) => {
    setSystemSettings(prev => ({ ...prev, ...newSettings }));
  };

  const exportData = (format: 'json' | 'csv') => {
    if (format === 'json') {
      const dump = {
        exportedAt: new Date().toISOString(),
        organization: 'Ingrain Architects',
        tickets,
        users,
        departments,
        articles
      };
      const blob = new Blob([JSON.stringify(dump, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `ingrain_helpdesk_export_${new Date().toISOString().split('T')[0]}.json`;
      a.click();
      URL.revokeObjectURL(url);
    } else {
      // CSV format for Tickets
      const headers = ['Ticket ID', 'Employee Name', 'Department', 'Category', 'Priority', 'Status', 'Subject', 'Created At', 'Resolved At', 'Assigned To'];
      const rows = tickets.map(t => [
        t.id,
        `"${t.employeeName.replace(/"/g, '""')}"`,
        `"${t.department}"`,
        `"${t.category}"`,
        t.priority,
        t.status,
        `"${t.subject.replace(/"/g, '""')}"`,
        t.createdAt,
        t.resolvedAt || '',
        `"${t.assignedTo?.name || 'Unassigned'}"`
      ]);
      const csvContent = [headers.join(','), ...rows.map(r => r.join(','))].join('\n');
      const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `ingrain_helpdesk_tickets_${new Date().toISOString().split('T')[0]}.csv`;
      a.click();
      URL.revokeObjectURL(url);
    }
  };

  const resetAllData = () => {
    localStorage.removeItem(STORAGE_KEYS.USERS);
    localStorage.removeItem(STORAGE_KEYS.CURRENT_USER);
    localStorage.removeItem(STORAGE_KEYS.TICKETS);
    localStorage.removeItem(STORAGE_KEYS.ARTICLES);
    localStorage.removeItem(STORAGE_KEYS.NOTIFICATIONS);
    localStorage.removeItem(STORAGE_KEYS.DEPARTMENTS);
    localStorage.removeItem(STORAGE_KEYS.SETTINGS);
    setUsers(INITIAL_USERS);
    setCurrentUserState(INITIAL_USERS[0]);
    setTickets(INITIAL_TICKETS);
    setArticles(INITIAL_ARTICLES);
    setNotifications(INITIAL_NOTIFICATIONS);
    setDepartments(INITIAL_DEPARTMENTS);
    setSystemSettings(DEFAULT_SETTINGS);
  };

  return (
    <HelpDeskContext.Provider value={{
      currentUser,
      setCurrentUser,
      users,
      tickets,
      articles,
      notifications,
      departments,
      systemSettings,
      darkMode,
      toggleDarkMode,
      createTicket,
      updateTicketStatus,
      assignTicket,
      updateTicketPriority,
      addComment,
      rateTicket,
      closeTicket,
      markArticleHelpful,
      createArticle,
      markNotificationRead,
      markAllNotificationsRead,
      activeEmailModal,
      setActiveEmailModal,
      addUser,
      updateUser,
      deleteUser,
      addCategoryToDepartment,
      updateDepartmentSla,
      updateSystemSettings,
      exportData,
      resetAllData
    }}>
      {children}
    </HelpDeskContext.Provider>
  );
};

export const useHelpDesk = () => {
  const context = useContext(HelpDeskContext);
  if (!context) {
    throw new Error('useHelpDesk must be used within a HelpDeskProvider');
  }
  return context;
};
