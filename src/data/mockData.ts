import { User, Ticket, KnowledgeArticle, AppNotification, DepartmentSummary } from '../types';

export const INITIAL_DEPARTMENTS: DepartmentSummary[] = [
  {
    name: 'IT Support',
    icon: 'Laptop',
    leadAgent: 'Sohel Shaikh',
    slaTargetHours: 8,
    description: 'Hardware, workstation IT assets, software licenses, VPN, network connectivity, and email access.',
    categories: [
      'Laptop Issue',
      'Software Installation',
      'Email Problem',
      'Network Issue',
      'VPN Access',
      'Hardware Request',
      'System Access'
    ]
  },
  {
    name: 'Admin Support',
    icon: 'Building2',
    leadAgent: 'Keshav Ramane',
    slaTargetHours: 12,
    description: 'Studio facilities, drafting stationery, office maintenance, site travel logistics, and plotter assets.',
    categories: [
      'Stationery',
      'Office Maintenance',
      'Travel Request',
      'Asset Request',
      'Facility Issue'
    ]
  },
  {
    name: 'HR Support',
    icon: 'Users',
    leadAgent: 'Nivas Camalavarttane',
    slaTargetHours: 24,
    description: 'Leave management, payroll queries, employment verification, insurance, attendance, and HR policies.',
    categories: [
      'Leave Request',
      'Salary Query',
      'Employment Documents',
      'Attendance Issue',
      'Policy Clarification'
    ]
  },
  {
    name: 'Finance Support',
    icon: 'Receipt',
    leadAgent: 'Sachin Jachak',
    slaTargetHours: 36,
    description: 'Site expense claims, per diem, consultant vendor billing, invoice queries, and disbursements.',
    categories: [
      'Invoice Query',
      'Payment Status',
      'Expense Claim',
      'Vendor Request'
    ]
  }
];

export const INITIAL_USERS: User[] = [
  {
    id: 'usr_emp_01',
    name: 'Ananya Rao',
    email: 'ananya.rao@ingrainarchitects.com',
    department: 'Architecture',
    role: 'employee',
    employeeCode: 'ING-EMP-104',
    designation: 'Senior Project Architect',
    phone: '+91 98201 44521',
    location: 'Mumbai Studio (Floor 4)'
  },
  {
    id: 'usr_emp_02',
    name: 'Sameer Joshi',
    email: 'sameer.joshi@ingrainarchitects.com',
    department: 'Architecture',
    role: 'employee',
    employeeCode: 'ING-EMP-182',
    designation: 'Architect & Computational Designer',
    phone: '+91 98402 11209',
    location: 'Mumbai Studio (Floor 3)'
  },
  {
    id: 'usr_it_sohel',
    name: 'Sohel Shaikh',
    email: 'sohel.shaikh@ingrainarchitects.com',
    department: 'IT Support',
    role: 'agent',
    employeeCode: 'ING-IT-001',
    designation: 'Lead IT Systems Specialist',
    phone: '+91 98112 33490',
    location: 'IT Operations Lab'
  },
  {
    id: 'usr_adm_keshav',
    name: 'Keshav Ramane',
    email: 'keshav.ramane@ingrainarchitects.com',
    department: 'Admin Support',
    role: 'agent',
    employeeCode: 'ING-ADM-001',
    designation: 'Lead Facilities & Studio Admin',
    phone: '+91 99201 88203',
    location: 'Studio Facilities Desk'
  },
  {
    id: 'usr_hr_nivas',
    name: 'Nivas Camalavarttane',
    email: 'nivas.c@ingrainarchitects.com',
    department: 'HR Support',
    role: 'agent',
    employeeCode: 'ING-HR-001',
    designation: 'Lead HR Operations Partner',
    phone: '+91 97230 45112',
    location: 'People Operations Suite'
  },
  {
    id: 'usr_hr_mohini',
    name: 'Mohini Shingote',
    email: 'mohini.s@ingrainarchitects.com',
    department: 'HR Support',
    role: 'agent',
    employeeCode: 'ING-HR-002',
    designation: 'HR Executive & People Operations',
    phone: '+91 97230 45113',
    location: 'People Operations Suite'
  },
  {
    id: 'usr_fin_sachin',
    name: 'Sachin Jachak',
    email: 'sachin.j@ingrainarchitects.com',
    department: 'Finance Support',
    role: 'agent',
    employeeCode: 'ING-FIN-001',
    designation: 'Lead Financial Controller',
    phone: '+91 98334 50221',
    location: 'Accounts & Finance Suite'
  },
  {
    id: 'usr_fin_parag',
    name: 'Parag Kurhade',
    email: 'parag.k@ingrainarchitects.com',
    department: 'Finance Support',
    role: 'agent',
    employeeCode: 'ING-FIN-002',
    designation: 'Senior Accounts & Expense Executive',
    phone: '+91 98334 50222',
    location: 'Accounts & Finance Suite'
  },
  {
    id: 'usr_admin',
    name: 'Rajesh Verma',
    email: 'rajesh.verma@ingrainarchitects.com',
    department: 'Executive Office',
    role: 'admin',
    employeeCode: 'ING-DIR-001',
    designation: 'Director of Practice & Operations',
    phone: '+91 98200 10001',
    location: 'Directorate Suite'
  }
];

export const INITIAL_TICKETS: Ticket[] = [
  {
    id: 'ING-2026-00042',
    employeeId: 'usr_emp_01',
    employeeName: 'Ananya Rao',
    employeeEmail: 'ananya.rao@ingrainarchitects.com',
    employeeCode: 'ING-EMP-104',
    department: 'IT Support',
    category: 'Hardware Request',
    priority: 'Critical',
    status: 'In Progress',
    subject: 'High-Performance BIM Workstation GPU crashing during Lumion & V-Ray renders',
    description: 'Workstation 14 on Floor 4 is crashing with CUDA Out-of-Memory and driver timeouts during 4K video exports for the BKC Commercial Tower client review tomorrow.',
    assignedTo: {
      id: 'usr_it_sohel',
      name: 'Sohel Shaikh',
      email: 'sohel.shaikh@ingrainarchitects.com',
      department: 'IT Support'
    },
    createdAt: '2026-09-29T14:30:00.000Z',
    updatedAt: '2026-09-30T08:15:00.000Z',
    attachments: [
      {
        id: 'att_01',
        name: 'BKC_Tower_Render_Crash_Log.txt',
        size: '184 KB',
        type: 'text/plain',
        uploadedAt: '2026-09-29T14:30:00.000Z'
      }
    ],
    comments: [
      {
        id: 'cm_01',
        ticketId: 'ING-2026-00042',
        authorId: 'usr_it_sohel',
        authorName: 'Sohel Shaikh',
        authorRole: 'agent',
        authorDepartment: 'IT Support',
        isInternalNote: false,
        content: 'Hi Ananya, I reviewed the crash dump. The NVIDIA Studio driver was running an outdated build. I have scheduled an in-place driver upgrade and memory cache flush on Workstation 14.',
        createdAt: '2026-09-30T08:15:00.000Z'
      },
      {
        id: 'cm_02',
        ticketId: 'ING-2026-00042',
        authorId: 'usr_it_sohel',
        authorName: 'Sohel Shaikh',
        authorRole: 'agent',
        authorDepartment: 'IT Support',
        isInternalNote: true,
        content: 'INTERNAL NOTE: If GPU memory continues to fail, we will swap with RTX 4090 card from test bench.',
        createdAt: '2026-09-30T08:18:00.000Z'
      }
    ],
    auditLog: [
      {
        id: 'aud_01',
        timestamp: '2026-09-29T14:30:00.000Z',
        actorName: 'Ananya Rao',
        actorRole: 'Employee',
        action: 'Ticket Created',
        details: 'Submitted ticket ING-2026-00042 under IT Support'
      },
      {
        id: 'aud_02',
        timestamp: '2026-09-29T14:30:05.000Z',
        actorName: 'System Engine',
        actorRole: 'System',
        action: 'Auto-Assigned',
        details: 'Routed to Sohel Shaikh (Lead IT Systems Specialist)'
      },
      {
        id: 'aud_03',
        timestamp: '2026-09-30T08:15:00.000Z',
        actorName: 'Sohel Shaikh',
        actorRole: 'Agent',
        action: 'Status Changed',
        details: 'Status updated from Assigned to In Progress'
      }
    ]
  },
  {
    id: 'ING-2026-00041',
    employeeId: 'usr_emp_01',
    employeeName: 'Ananya Rao',
    employeeEmail: 'ananya.rao@ingrainarchitects.com',
    employeeCode: 'ING-EMP-104',
    department: 'IT Support',
    category: 'Hardware Request',
    priority: 'High',
    status: 'Assigned',
    subject: 'Additional 32-inch 4K Color-Accurate Monitor for Masterplan Zoning',
    description: 'Working on the Navi Mumbai waterfront township schematic design. Dual viewport is essential to inspect GIS layers alongside AutoCAD masterplan files.',
    assignedTo: {
      id: 'usr_it_sohel',
      name: 'Sohel Shaikh',
      email: 'sohel.shaikh@ingrainarchitects.com',
      department: 'IT Support'
    },
    createdAt: '2026-09-28T11:00:00.000Z',
    updatedAt: '2026-09-28T14:20:00.000Z',
    attachments: [],
    comments: [
      {
        id: 'cm_03',
        ticketId: 'ING-2026-00041',
        authorId: 'usr_it_sohel',
        authorName: 'Sohel Shaikh',
        authorRole: 'agent',
        authorDepartment: 'IT Support',
        isInternalNote: false,
        content: 'Hi Ananya, we have Dell UltraSharp 32" panels in inventory. I will setup DisplayPort calibration at your desk tomorrow morning.',
        createdAt: '2026-09-28T14:20:00.000Z'
      }
    ],
    auditLog: [
      {
        id: 'aud_04',
        timestamp: '2026-09-28T11:00:00.000Z',
        actorName: 'Ananya Rao',
        actorRole: 'Employee',
        action: 'Ticket Created',
        details: 'Submitted ticket under IT Support'
      },
      {
        id: 'aud_05',
        timestamp: '2026-09-28T11:02:00.000Z',
        actorName: 'System Engine',
        actorRole: 'System',
        action: 'Auto-Assigned',
        details: 'Routed to Sohel Shaikh (Lead IT Systems Specialist)'
      }
    ]
  },
  {
    id: 'ING-2026-00040',
    employeeId: 'usr_emp_02',
    employeeName: 'Sameer Joshi',
    employeeEmail: 'sameer.joshi@ingrainarchitects.com',
    employeeCode: 'ING-EMP-182',
    department: 'Finance Support',
    category: 'Expense Claim',
    priority: 'Medium',
    status: 'Waiting for Employee',
    subject: 'Site visit travel expense claim - Pune Residential Tower structural inspection',
    description: 'Cab fares and intercity train tickets for the site inspection on Sept 22nd. Total claimed amount: INR 6,450.',
    assignedTo: {
      id: 'usr_fin_sachin',
      name: 'Sachin Jachak',
      email: 'sachin.j@ingrainarchitects.com',
      department: 'Finance Support'
    },
    createdAt: '2026-09-26T09:10:00.000Z',
    updatedAt: '2026-09-27T16:00:00.000Z',
    attachments: [
      {
        id: 'att_02',
        name: 'Pune_Site_Receipts_Summary.pdf',
        size: '1.2 MB',
        type: 'application/pdf',
        uploadedAt: '2026-09-26T09:10:00.000Z'
      }
    ],
    comments: [
      {
        id: 'cm_04',
        ticketId: 'ING-2026-00040',
        authorId: 'usr_fin_sachin',
        authorName: 'Sachin Jachak',
        authorRole: 'agent',
        authorDepartment: 'Finance Support',
        isInternalNote: false,
        content: 'Hi Sameer, please provide the GST invoice copy for hotel stay or signed supervisor approval slip so we can disburse in this Friday payroll run.',
        createdAt: '2026-09-27T16:00:00.000Z'
      }
    ],
    auditLog: [
      {
        id: 'aud_06',
        timestamp: '2026-09-26T09:10:00.000Z',
        actorName: 'Sameer Joshi',
        actorRole: 'Employee',
        action: 'Ticket Created',
        details: 'Submitted ticket under Finance Support'
      },
      {
        id: 'aud_07',
        timestamp: '2026-09-27T16:00:00.000Z',
        actorName: 'Sachin Jachak',
        actorRole: 'Agent',
        action: 'Status Changed',
        details: 'Changed status to Waiting for Employee'
      }
    ]
  },
  {
    id: 'ING-2026-00039',
    employeeId: 'usr_emp_01',
    employeeName: 'Ananya Rao',
    employeeEmail: 'ananya.rao@ingrainarchitects.com',
    employeeCode: 'ING-EMP-104',
    department: 'Admin Support',
    category: 'Office Maintenance',
    priority: 'High',
    status: 'New',
    subject: 'HP DesignJet A0 Plotter paper jam and low yellow cartridge in Studio Wing B',
    description: 'The main architectural plotter is showing Error 79:04 and cartridge depletion. We have 14 sets of G+20 municipal submission blueprints that need to be plotted by 5:00 PM today.',
    assignedTo: {
      id: 'usr_adm_keshav',
      name: 'Keshav Ramane',
      email: 'keshav.ramane@ingrainarchitects.com',
      department: 'Admin Support'
    },
    createdAt: '2026-09-30T07:45:00.000Z',
    updatedAt: '2026-09-30T07:45:00.000Z',
    attachments: [],
    comments: [],
    auditLog: [
      {
        id: 'aud_08',
        timestamp: '2026-09-30T07:45:00.000Z',
        actorName: 'Ananya Rao',
        actorRole: 'Employee',
        action: 'Ticket Created',
        details: 'Ticket generated automatically with ID ING-2026-00039'
      },
      {
        id: 'aud_08_assign',
        timestamp: '2026-09-30T07:45:05.000Z',
        actorName: 'System Engine',
        actorRole: 'System',
        action: 'Auto-Assigned',
        details: 'Routed to Keshav Ramane (Lead Facilities & Studio Admin)'
      }
    ]
  },
  {
    id: 'ING-2026-00038',
    employeeId: 'usr_emp_02',
    employeeName: 'Sameer Joshi',
    employeeEmail: 'sameer.joshi@ingrainarchitects.com',
    employeeCode: 'ING-EMP-182',
    department: 'HR Support',
    category: 'Leave Request',
    priority: 'Low',
    status: 'Resolved',
    subject: 'Earned Leave application for architectural study tour (Oct 12 - Oct 16)',
    description: 'Applying for 5 days of earned leave to attend the National Architecture Biennale and field research.',
    assignedTo: {
      id: 'usr_hr_nivas',
      name: 'Nivas Camalavarttane',
      email: 'nivas.c@ingrainarchitects.com',
      department: 'HR Support'
    },
    createdAt: '2026-09-22T10:00:00.000Z',
    updatedAt: '2026-09-23T15:30:00.000Z',
    resolvedAt: '2026-09-23T15:30:00.000Z',
    resolutionNotes: 'Approved by Studio Principal and recorded in Ingrain HRMS. Leave balance updated.',
    satisfactionRating: 5,
    attachments: [],
    comments: [
      {
        id: 'cm_05',
        ticketId: 'ING-2026-00038',
        authorId: 'usr_hr_nivas',
        authorName: 'Nivas Camalavarttane',
        authorRole: 'agent',
        authorDepartment: 'HR Support',
        isInternalNote: false,
        content: 'Hi Sameer, your leave has been approved by Mr. Rajesh Verma and registered in the HR system. Safe travels!',
        createdAt: '2026-09-23T15:30:00.000Z'
      }
    ],
    auditLog: [
      {
        id: 'aud_09',
        timestamp: '2026-09-22T10:00:00.000Z',
        actorName: 'Sameer Joshi',
        actorRole: 'Employee',
        action: 'Ticket Created',
        details: 'Submitted leave approval request'
      },
      {
        id: 'aud_10',
        timestamp: '2026-09-23T15:30:00.000Z',
        actorName: 'Nivas Camalavarttane',
        actorRole: 'Agent',
        action: 'Ticket Resolved',
        details: 'Marked resolved with notes'
      }
    ]
  },
  {
    id: 'ING-2026-00037',
    employeeId: 'usr_emp_01',
    employeeName: 'Ananya Rao',
    employeeEmail: 'ananya.rao@ingrainarchitects.com',
    employeeCode: 'ING-EMP-104',
    department: 'IT Support',
    category: 'VPN Access',
    priority: 'Medium',
    status: 'Closed',
    subject: 'GlobalProtect VPN tunnel reconnection issue on macOS workstation',
    description: 'Whenever connected to client hotspot on site, the SSL VPN drops after 10 minutes.',
    assignedTo: {
      id: 'usr_it_sohel',
      name: 'Sohel Shaikh',
      email: 'sohel.shaikh@ingrainarchitects.com',
      department: 'IT Support'
    },
    createdAt: '2026-09-18T09:00:00.000Z',
    updatedAt: '2026-09-19T11:45:00.000Z',
    resolvedAt: '2026-09-19T10:15:00.000Z',
    closedAt: '2026-09-19T11:45:00.000Z',
    resolutionNotes: 'Updated MTU size to 1350 and reissued certificate profile. Client tested successfully.',
    satisfactionRating: 5,
    attachments: [],
    comments: [
      {
        id: 'cm_06',
        ticketId: 'ING-2026-00037',
        authorId: 'usr_it_sohel',
        authorName: 'Sohel Shaikh',
        authorRole: 'agent',
        authorDepartment: 'IT Support',
        isInternalNote: false,
        content: 'Profile configuration pushed via MDM. Tested stable for 2 hours continuous ping.',
        createdAt: '2026-09-19T10:15:00.000Z'
      }
    ],
    auditLog: [
      {
        id: 'aud_11',
        timestamp: '2026-09-18T09:00:00.000Z',
        actorName: 'Ananya Rao',
        actorRole: 'Employee',
        action: 'Ticket Created',
        details: 'Submitted ticket'
      },
      {
        id: 'aud_12',
        timestamp: '2026-09-19T10:15:00.000Z',
        actorName: 'Sohel Shaikh',
        actorRole: 'Agent',
        action: 'Ticket Resolved',
        details: 'Marked resolved'
      },
      {
        id: 'aud_13',
        timestamp: '2026-09-19T11:45:00.000Z',
        actorName: 'Ananya Rao',
        actorRole: 'Employee',
        action: 'Ticket Closed',
        details: 'Closed by employee with 5-star rating'
      }
    ]
  }
];

export const INITIAL_ARTICLES: KnowledgeArticle[] = [
  {
    id: 'kb_01',
    title: 'Autodesk Revit & BIM Central Model Sync Guidelines',
    category: 'IT Guides',
    excerpt: 'Step-by-step best practices for architectural project teams to avoid worksharing corruptions and slow sync times.',
    content: `### Objective
All Ingrain project teams working in Revit 2024/2025/2026 must adhere to standard central model synchronization workflows.

### 1. Worksharing Interval Rules
- **Do not sync simultaneously**: Always coordinate with team members before initiating 'Synchronize with Central'.
- **Frequency**: Sync your local model at least twice a day (before lunch at 1:00 PM and before end of day at 6:30 PM).
- **Compact Central Model**: IT systems run the 'Compact Central Model' utility during Friday evening archive cycles.

### 2. Resolving "Model is Locked" Errors
1. Open the Ingrain BIM Collaboration Dashboard.
2. Check if a team member has borrowed elements or left their machine in standby while holding worksets.
3. If an unreleased workset persists, contact Sohel Shaikh (IT Support) with the Central Model file path.`,
    tags: ['Revit', 'BIM', 'Worksharing', 'Architecture', 'IT'],
    views: 342,
    helpfulCount: 48,
    updatedAt: '2026-09-20',
    readTimeMinutes: 4,
    featured: true
  },
  {
    id: 'kb_02',
    title: 'Connecting to Ingrain Architects Secure VPN (Remote Work)',
    category: 'IT Guides',
    excerpt: 'How to install and authenticate GlobalProtect VPN for accessing studio NAS storage and license servers.',
    content: `### Pre-requisites
- Active Ingrain Architects email credentials (\`@ingrainarchitects.com\`).
- Ingrain Authenticator 2FA configured on your mobile phone.

### Connection Steps
1. Launch **GlobalProtect** on your company laptop.
2. Portal Address: \`vpn.ingrainarchitects.com\`.
3. Enter your network username and password.
4. Approve the 2FA push notification.
5. Once connected, your studio mapped network drives (\`Z:\\Projects\` and \`Y:\\Studio_Library\`) will automatically reconnect.`,
    tags: ['VPN', 'Remote Access', 'Network', 'IT'],
    views: 520,
    helpfulCount: 89,
    updatedAt: '2026-09-15',
    readTimeMinutes: 3,
    featured: true
  },
  {
    id: 'kb_03',
    title: 'Site Visit Travel & Per Diem Policy 2026',
    category: 'HR Policies',
    excerpt: 'Official policy on domestic travel reimbursement, site allowances, safety gear requirements, and hotel bookings.',
    content: `### 1. Travel Authorization
All site visits require pre-approval from the Project Director via the Ingrain HelpDesk travel request form at least 48 hours prior to departure.

### 2. Per Diem & Allowances
- **Metro Cities (Mumbai, Delhi-NCR, Bengaluru)**: INR 1,800/day meal & local transit allowance.
- **Tier 2/3 Locations**: INR 1,200/day allowance.
- Keep all original itemized tax invoices. Contact Sachin Jachak or Parag Kurhade in Finance for expense clearance.`,
    tags: ['Travel', 'HR', 'Reimbursement', 'Site Visit', 'Finance'],
    views: 290,
    helpfulCount: 37,
    updatedAt: '2026-09-10',
    readTimeMinutes: 5,
    featured: true
  },
  {
    id: 'kb_04',
    title: 'Large Format Blueprint & Plotter Operations Protocol',
    category: 'Admin Guidelines',
    excerpt: 'Guidelines for operating Studio Wing A and Wing B HP DesignJet plotters, paper rolls, and submission printing with Keshav Ramane.',
    content: `### Plotter Specifications
- **Plotter A (Wing A)**: Dedicated to draft review bond paper (80 gsm) - Sizes A2, A1, A0.
- **Plotter B (Wing B)**: Dedicated to final client presentation matte photo paper & Mylar films.

### Submission Batch Rules
- When plotting more than 10 sheets of A0, submit an Admin Support ticket to Keshav Ramane 3 hours in advance so facilities can ensure fresh paper roll feeding and ink levels.
- Always use the preset Ingrain Pen Style table (\`INGRAIN_ARCH_2026.ctb\`) in AutoCAD for proper line-weight calibration.`,
    tags: ['Plotter', 'Printing', 'Admin', 'Blueprints'],
    views: 184,
    helpfulCount: 29,
    updatedAt: '2026-09-05',
    readTimeMinutes: 3
  },
  {
    id: 'kb_05',
    title: 'Annual Earned Leave & Compensatory Off Regulations',
    category: 'HR Policies',
    excerpt: 'Rules regarding leave accrual, project milestone blackouts, and compensatory time off for weekend site duties handled by Nivas Camalavarttane & Mohini Shingote.',
    content: `### Leave Entitlement
- All full-time employees accrue 1.75 days of Earned Leave (EL) per completed month of service (21 days annually).
- Contact Nivas Camalavarttane or Mohini Shingote in HR Support for leave balance reconciliations.

### Compensatory Off (Comp-Off)
- Site inspections or client milestone presentations conducted on Saturdays or Sundays qualify for 1 day of comp-off.
- Comp-off must be availed within 60 days of accrual.`,
    tags: ['Leave', 'HR', 'Attendance', 'Comp-off'],
    views: 412,
    helpfulCount: 65,
    updatedAt: '2026-08-28',
    readTimeMinutes: 4
  },
  {
    id: 'kb_06',
    title: 'Archival & Studio Data Management Standard',
    category: 'Company Procedures',
    excerpt: 'Guidelines for archiving project AutoCAD DWG and BIM models on the central Ingrain NAS repository.',
    content: `### Preparation Checklist
1. **Purge Unused Elements**: Purge unreferenced blocks, materials, and layers in AutoCAD/Rhino before final handover.
2. **Absolute Network Paths**: Coordinate with Sohel Shaikh in IT for project folder write access.`,
    tags: ['Archival', 'Data', 'IT', 'Procedures'],
    views: 265,
    helpfulCount: 42,
    updatedAt: '2026-09-12',
    readTimeMinutes: 4
  }
];

export const INITIAL_NOTIFICATIONS: AppNotification[] = [
  {
    id: 'notif_01',
    userId: 'usr_emp_01',
    ticketId: 'ING-2026-00042',
    title: 'Ticket In Progress: ING-2026-00042',
    message: 'Sohel Shaikh updated status to In Progress and left a reply regarding workstation driver update.',
    type: 'in_progress',
    isRead: false,
    createdAt: '2026-09-30T08:15:00.000Z',
    emailSubject: '[INGRAIN HelpDesk] Status Update: ING-2026-00042 In Progress',
    emailSnippet: 'Your ticket "High-Performance BIM Workstation GPU crashing" is now being addressed by Sohel Shaikh.'
  },
  {
    id: 'notif_02',
    userId: 'usr_emp_01',
    ticketId: 'ING-2026-00041',
    title: 'Ticket Assigned: ING-2026-00041',
    message: 'Your request for 32" 4K Monitor has been assigned to IT Support (Sohel Shaikh).',
    type: 'assigned',
    isRead: false,
    createdAt: '2026-09-28T11:02:00.000Z',
    emailSubject: '[INGRAIN HelpDesk] Assigned: ING-2026-00041 to IT Support',
    emailSnippet: 'Lead IT Systems Specialist Sohel Shaikh has been assigned to your hardware request.'
  },
  {
    id: 'notif_03',
    userId: 'usr_emp_01',
    ticketId: 'ING-2026-00039',
    title: 'Ticket Created: ING-2026-00039',
    message: 'Your ticket ING-2026-00039 for HP DesignJet Plotter has been assigned to Keshav Ramane (Admin Support).',
    type: 'created',
    isRead: true,
    createdAt: '2026-09-30T07:45:00.000Z',
    emailSubject: '[INGRAIN HelpDesk] Confirmation: Ticket ING-2026-00039 Created',
    emailSnippet: 'Your support ticket has been received and routed to Keshav Ramane in Admin Support.'
  },
  {
    id: 'notif_04',
    userId: 'usr_emp_02',
    ticketId: 'ING-2026-00038',
    title: 'Ticket Resolved: ING-2026-00038',
    message: 'Nivas Camalavarttane has marked your leave request ING-2026-00038 as Resolved.',
    type: 'resolved',
    isRead: true,
    createdAt: '2026-09-23T15:30:00.000Z',
    emailSubject: '[INGRAIN HelpDesk] Resolved: ING-2026-00038 Approved',
    emailSnippet: 'Your issue has been resolved by Nivas Camalavarttane. Please review and provide feedback.'
  }
];
