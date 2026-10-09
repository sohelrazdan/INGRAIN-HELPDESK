import { 
  User, 
  Ticket, 
  KnowledgeArticle, 
  AppNotification, 
  DepartmentSummary, 
  FAQSuggestion, 
  SearchHistoryEntry, 
  ResourcePermissionMatrix, 
  AppRole 
} from '../types';
import { INITIAL_DATABASE_USERS } from '../lib/authService';

export const INITIAL_DEPARTMENTS: DepartmentSummary[] = [
  {
    name: 'IT Support',
    icon: 'Laptop',
    leadAgent: 'Sohel Shaikh',
    slaTargetHours: 8,
    description: 'Hardware, workstation IT assets, software licenses, VPN, network connectivity, and email access.',
    categories: [
      'Laptop / Workstation Issue',
      'Software Installation & Licensing',
      'Email & Google Workspace',
      'Network & Wi-Fi Connectivity',
      'VPN & Remote Access',
      'System Access / Password Reset',
      'Hardware & Peripherals Request',
      'Printer & Plotter Support',
      'Security Incident / Phishing Alert',
      'Cloud & Server Infrastructure',
      'Other IT Issue'
    ]
  },
  {
    name: 'Admin Support',
    icon: 'Building2',
    leadAgent: 'Keshav Ramane',
    slaTargetHours: 12,
    description: 'Studio facilities, drafting stationery, office maintenance, site travel logistics, and plotter assets.',
    categories: [
      'Access Card & Biometrics',
      'Drafting Stationery & Supplies',
      'Office Maintenance & Electrical',
      'Desk / Studio Relocation',
      'Courier & Dispatch Logistics',
      'Travel & Cab Booking',
      'Conference & Meeting Room Booking',
      'Facility & Housekeeping',
      'Asset Request & Plotter Media',
      'Other Admin Issue'
    ]
  },
  {
    name: 'HR Support',
    icon: 'Users',
    leadAgent: 'Nivas Camalavarttane',
    slaTargetHours: 24,
    description: 'Leave management, payroll queries, employment verification, insurance, attendance, and HR policies.',
    categories: [
      'Leave & Attendance Regularization',
      'Payroll & Salary Slip Query',
      'Reimbursement & Medical Insurance',
      'Onboarding & Offboarding Documents',
      'Employee Grievance & Policy Clarification',
      'Performance Appraisal & Increment',
      'Experience & Employment Verification',
      'Statutory Compliance (PF / ESIC)',
      'Other HR Issue'
    ]
  },
  {
    name: 'Finance Support',
    icon: 'Receipt',
    leadAgent: 'Sachin Jachak',
    slaTargetHours: 36,
    description: 'Site expense claims, per diem, consultant vendor billing, invoice queries, and disbursements.',
    categories: [
      'Vendor & Consultant Invoicing',
      'Client Project Billing Query',
      'Site Expense Claims & Reimbursements',
      'TDS / GST / Tax Queries',
      'Bank Guarantee & Payment Follow-up',
      'Audit Support & Reconciliation',
      'Commercial Budget Allocation',
      'Petty Cash Disbursement',
      'Other Finance Issue'
    ]
  },
  {
    name: 'Contracts',
    icon: 'FileText',
    leadAgent: 'Accounts & Legal Team',
    slaTargetHours: 24,
    description: 'Client proposals, project agreement terms, fee milestone delays, document revisions, and commercial contract approvals.',
    categories: [
      'Proposal Failed to Send',
      'Proposal Submission Delay',
      'Client Profile Delay / Information Pending',
      'Client Profile Update Required',
      'Client Information Missing',
      'Proposal Revision Required',
      'Contract / Agreement Delay',
      'Contract Review Required',
      'Contract Document Issue',
      'Client Follow-up Pending',
      'Approval / Commercial Confirmation Pending',
      'Client Onboarding Agreement',
      'Non-Disclosure Agreement (NDA)',
      'Master Services Agreement (MSA)',
      'Statement of Work (SOW) Review',
      'Vendor Contract Review',
      'Contract Renewal & Extension',
      'Stamp Duty / Franking Request',
      'SLA / Compliance Validation',
      'Amendment Request',
      'Termination Notice',
      'Dispute Resolution',
      'Other Contracts Query'
    ]
  },
  {
    name: 'Travel Desk',
    icon: 'Plane',
    leadAgent: 'Pooja Sharma',
    slaTargetHours: 12,
    description: 'Domestic & international flight tickets, hotel reservations, train/cab bookings, site visit travel, forex, visa, and per diem settlements.',
    categories: [
      'Domestic Flight Booking',
      'International Flight Booking',
      'Hotel & Accommodation Request',
      'Train / Rail Reservation',
      'Airport Cab & Local Logistics',
      'Site Visit Travel Request',
      'Travel Advance & Per Diem',
      'Flight Reschedule / Cancellation',
      'Hotel Modification / Cancellation',
      'Visa Assistance & Travel Insurance',
      'Passport / Travel Documentation',
      'Travel Expense Claim & Settlement',
      'Emergency Travel Support',
      'Corporate Travel Card / Forex',
      'Other Travel Desk Query'
    ]
  }
];

export const INITIAL_USERS: User[] = INITIAL_DATABASE_USERS;

export const INITIAL_TICKETS: Ticket[] = [
  {
    id: 'ING-2026-00044',
    employeeId: 'usr_emp_01',
    employeeName: 'Ananya Rao',
    employeeEmail: 'ananya.rao@ingrainarchitects.com',
    employeeCode: 'ING-EMP-104',
    department: 'Travel Desk',
    category: 'Domestic Flight Booking',
    priority: 'High',
    status: 'In Progress',
    subject: 'Mumbai to Bengaluru Return Flight & Hotel - Whitefield Masterplan Client Inspection',
    description: 'Need round-trip flights BOM-BLR for the senior design team (Ananya Rao & Sameer Joshi) for client presentation and site inspection on 12th-14th October 2026, plus hotel booking near Whitefield.',
    assignedTo: {
      id: 'usr_trv_pooja',
      name: 'Pooja Sharma',
      email: 'pooja.s@ingrain.co',
      department: 'Travel Desk'
    },
    createdAt: '2026-09-30T10:15:00.000Z',
    updatedAt: '2026-09-30T11:20:00.000Z',
    attachments: [
      {
        id: 'att_trv_01',
        name: 'Whitefield_Site_Inspection_Travel_Approval.pdf',
        size: '1.2 MB',
        type: 'application/pdf',
        uploadedAt: '2026-09-30T10:15:00.000Z'
      }
    ],
    comments: [
      {
        id: 'cm_trv_01',
        ticketId: 'ING-2026-00044',
        authorId: 'usr_trv_pooja',
        authorName: 'Pooja Sharma',
        authorRole: 'agent',
        authorDepartment: 'Travel Desk',
        isInternalNote: false,
        content: 'Hi Ananya, I have shortlisted Indigo 6E-512 departing BOM 07:15 AM on 12th Oct, and return flight 6E-678 departing BLR 08:30 PM on 14th Oct. Hotel options sent for principal approval.',
        createdAt: '2026-09-30T11:20:00.000Z'
      }
    ],
    auditLog: [
      {
        id: 'aud_trv_01',
        timestamp: '2026-09-30T10:15:00.000Z',
        actorName: 'Ananya Rao',
        actorRole: 'Employee',
        action: 'Ticket Created',
        details: 'Ticket ING-2026-00044 raised under Travel Desk (Domestic Flight Booking)'
      },
      {
        id: 'aud_trv_02',
        timestamp: '2026-09-30T10:15:05.000Z',
        actorName: 'System Engine',
        actorRole: 'System',
        action: 'Auto-Assigned',
        details: 'Routed to Pooja Sharma (Lead Corporate Travel & Logistics Partner)'
      },
      {
        id: 'aud_trv_03',
        timestamp: '2026-09-30T11:20:00.000Z',
        actorName: 'Pooja Sharma',
        actorRole: 'Agent',
        action: 'Status Changed',
        details: 'Status updated from Assigned to In Progress'
      }
    ]
  },
  {
    id: 'ING-2026-00043',
    employeeId: 'usr_emp_02',
    employeeName: 'Sameer Joshi',
    employeeEmail: 'sameer.joshi@ingrainarchitects.com',
    employeeCode: 'ING-EMP-182',
    department: 'Contracts',
    category: 'Proposal Revision Required',
    priority: 'High',
    status: 'In Progress',
    subject: 'Proposal Revision Required - Commercial Terms & Milestone Schedule for Navi Mumbai Tech Park',
    description: 'Client legal counsel requested revisions to Milestone Clause 4.2 regarding BIM LOD-400 deliverables and payment schedule before signing the master service agreement.',
    assignedTo: {
      id: 'usr_org_contracts',
      name: 'Contracts & Legal Team',
      email: 'contracts@ingrainarchitects.com',
      department: 'Contracts'
    },
    createdAt: '2026-09-30T11:00:00.000Z',
    updatedAt: '2026-09-30T11:45:00.000Z',
    attachments: [
      {
        id: 'att_cnt_01',
        name: 'Navi_Mumbai_TechPark_Draft_Contract_v2.pdf',
        size: '2.4 MB',
        type: 'application/pdf',
        uploadedAt: '2026-09-30T11:00:00.000Z'
      }
    ],
    comments: [
      {
        id: 'cm_cnt_01',
        ticketId: 'ING-2026-00043',
        authorId: 'usr_org_contracts',
        authorName: 'Contracts & Legal Team',
        authorRole: 'agent',
        authorDepartment: 'Contracts',
        isInternalNote: false,
        content: 'Draft contract revision is currently being reviewed with Mr. Rajesh Verma. We have notified accounts@ingrainarchitects.com and hr@ingrainarchitects.com to synchronize commercial terms.',
        createdAt: '2026-09-30T11:45:00.000Z'
      }
    ],
    auditLog: [
      {
        id: 'aud_cnt_01',
        timestamp: '2026-09-30T11:00:00.000Z',
        actorName: 'Sameer Joshi',
        actorRole: 'Employee',
        action: 'Ticket Created',
        details: 'Ticket ING-2026-00043 raised under Contracts (Proposal Revision Required)'
      },
      {
        id: 'aud_cnt_02',
        timestamp: '2026-09-30T11:00:05.000Z',
        actorName: 'System Engine',
        actorRole: 'System',
        action: 'Auto-Assigned',
        details: 'Routed to Contracts & Legal Team (contracts@ingrainarchitects.com)'
      }
    ]
  },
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
    title: 'How to Reset Your Corporate Password & Unlock Account',
    question: 'How to reset password?',
    shortDescription: 'Self-service password reset procedure for workstation, Microsoft 365, and VPN access.',
    answer: 'Employees can reset forgotten passwords or unfreeze locked accounts directly through the HelpDesk authentication portal or Microsoft 365 Self-Service Password Reset (SSPR). Ensure your new password is at least 8 characters long and contains uppercase, lowercase, numbers, and symbols.',
    content: `### Password Policy Standards
Passwords must be updated every 90 days. Avoid using studio project codes or easily guessed dates.

### Security Criteria
- Minimum 8 characters in length
- At least one uppercase letter (A-Z)
- At least one numeral (0-9)
- At least one special symbol (!@#$%^&*)

### Troubleshooting
If your mobile verification code does not arrive within 60 seconds, check your corporate SMS inbox or submit an urgent IT Support ticket to Sohel Shaikh.`,
    steps: [
      'Navigate to the login screen and click "Forgot password?"',
      'Enter your registered User ID / Email address',
      'Check your secondary recovery email or mobile SMS for the 6-digit verification code',
      'Input the verification code and define your new secure password',
      'Click "Update Password" and immediately log in with your new credentials'
    ],
    attachments: [
      {
        id: 'att_kb_pass_01',
        name: 'Ingrain_Password_Policy_2026.pdf',
        size: '142 KB',
        type: 'application/pdf',
        uploadedAt: '2026-09-01T09:00:00.000Z',
        uploadedBy: 'Sohel Shaikh'
      }
    ],
    relatedArticleIds: ['kb_02', 'kb_04'],
    category: 'General FAQs',
    tags: ['Password', 'Login', 'Account', 'IT Support', 'Security'],
    createdBy: 'Sohel Shaikh (IT Support)',
    updatedDate: '2026-09-25',
    updatedAt: '2026-09-25',
    views: 840,
    helpfulCount: 142,
    notHelpfulCount: 4,
    readTimeMinutes: 2,
    featured: true
  },
  {
    id: 'kb_02',
    title: 'Connecting to Ingrain Architects Secure VPN (Remote Work)',
    question: 'Laptop VPN not working',
    shortDescription: 'Troubleshooting guide and connection setup for GlobalProtect SSL VPN.',
    answer: 'Ingrain Architects operates an enterprise Palo Alto GlobalProtect SSL VPN gateway for remote work. If your VPN drops connection or refuses to connect, ensure you are connected to the correct portal address (vpn.ingrainarchitects.com) and approve the 2FA mobile notification.',
    content: `### Pre-requisites
- Active corporate email credentials.
- Two-Factor Authentication configured on your smartphone.

### Resolving Connection Drops
- When connected via mobile hotspot, packet fragmentation can cause drops. In GlobalProtect Settings, check that the MTU is set to 1350.
- Ensure your antivirus software allows outbound traffic on ports 443 and 4501.
- If certificates fail to refresh, contact Sohel Shaikh in IT Support.`,
    steps: [
      'Open the GlobalProtect client from the Windows taskbar or macOS menu bar',
      'Verify the portal address is set to: vpn.ingrainarchitects.com',
      'Click Connect and enter your corporate email and password',
      'Acknowledge the 2FA push notification sent to your mobile phone',
      'Once connected, test network drives by navigating to Z:\\Projects in File Explorer'
    ],
    attachments: [
      {
        id: 'att_kb_vpn_01',
        name: 'VPN_Client_Setup_Guide.pdf',
        size: '310 KB',
        type: 'application/pdf',
        uploadedAt: '2026-09-15T10:00:00.000Z',
        uploadedBy: 'Sohel Shaikh'
      }
    ],
    relatedArticleIds: ['kb_01', 'kb_04'],
    category: 'IT Support',
    tags: ['VPN', 'Remote Work', 'GlobalProtect', 'Network', 'IT'],
    createdBy: 'Sohel Shaikh (IT Support)',
    updatedDate: '2026-09-28',
    updatedAt: '2026-09-28',
    views: 695,
    helpfulCount: 118,
    notHelpfulCount: 7,
    readTimeMinutes: 3,
    featured: true
  },
  {
    id: 'kb_03',
    title: 'Applying for Leave & Compensatory Off in Studio HRMS',
    question: 'How to apply leave?',
    shortDescription: 'Guidelines on earned leave entitlement, emergency sick leave, and comp-off applications.',
    answer: 'Employees can apply for Earned Leave, Casual Leave, Sick Leave, or Compensatory Off through the Ingrain HR portal. Submissions should be made at least 48 hours in advance for planned leaves to prevent project milestone disruptions.',
    content: `### Leave Entitlements
- **Earned Leave (EL)**: 1.75 days accrued per month of service (21 days per year).
- **Casual / Sick Leave**: 8 days allocated annually.
- **Compensatory Off**: Earned by working full weekends for client project deadlines or site duties. Must be availed within 60 days.

### Approvals Hierarchy
Leaves are reviewed by your Studio Project Lead and formally documented by Nivas Camalavarttane or Mohini Shingote in HR Support.`,
    steps: [
      'Click "+ Raise Ticket" in the HelpDesk portal and select "HR Support"',
      'Under Category, choose "Leave Request"',
      'Specify the start date, end date, and total number of working days',
      'Detail the coverage plan for your project deliverables in the description',
      'Submit the ticket. You will receive an automated notification once approved'
    ],
    attachments: [
      {
        id: 'att_kb_leave_01',
        name: 'Ingrain_Leave_Calendar_2026.pdf',
        size: '220 KB',
        type: 'application/pdf',
        uploadedAt: '2026-08-20T08:00:00.000Z',
        uploadedBy: 'Nivas Camalavarttane'
      }
    ],
    relatedArticleIds: ['kb_05', 'kb_07'],
    category: 'HR Policies',
    tags: ['Leave', 'HR', 'Vacation', 'Attendance', 'Comp-off'],
    createdBy: 'Nivas Camalavarttane (HR Support)',
    updatedDate: '2026-09-22',
    updatedAt: '2026-09-22',
    views: 530,
    helpfulCount: 94,
    notHelpfulCount: 3,
    readTimeMinutes: 3,
    featured: true
  },
  {
    id: 'kb_04',
    title: 'How to Install Studio Architecture Software & Manage Licenses',
    question: 'How to install software?',
    shortDescription: 'Procedures for Autodesk Revit, AutoCAD, Rhino 8, Enscape, Lumion, and Adobe CC installation.',
    answer: 'Architectural drafting and 3D visualization applications must be deployed through the corporate Software Center or licensed IT packages to ensure workstation stability, GPU driver synchronization, and Autodesk network license pool compliance.',
    content: `### Approved Studio Software Suite
- **CAD & BIM**: Autodesk Revit 2024/2026, AutoCAD Architecture, Navisworks Manage
- **3D Modeling & Computational**: Rhinoceros 8, Grasshopper, SketchUp Pro
- **Visualization**: Lumion 2024, Enscape 4.0, Chaos V-Ray 6
- **Graphics & Publishing**: Adobe Creative Cloud (InDesign, Photoshop, Illustrator)

### License Pool Access
Network floating licenses are served via the internal license manager at \`license.ingrain.local\`. Never install unapproved plugins or cracks as they corrupt central BIM collaboration files.`,
    steps: [
      'Open Windows Start Menu and launch "Ingrain Software Portal"',
      'Search for the required application (e.g., "Revit 2026" or "Rhino 8")',
      'Click "Install" to initiate background silent deployment',
      'When prompted for license server, choose "Network License" and enter: license.ingrain.local',
      'If the software requires admin elevation, raise an IT Support ticket with the machine name'
    ],
    attachments: [
      {
        id: 'att_kb_sw_01',
        name: 'Approved_Software_Catalogue_2026.pdf',
        size: '480 KB',
        type: 'application/pdf',
        uploadedAt: '2026-09-10T11:00:00.000Z',
        uploadedBy: 'Sohel Shaikh'
      }
    ],
    relatedArticleIds: ['kb_01', 'kb_02'],
    category: 'Software Guides',
    tags: ['Software', 'Revit', 'AutoCAD', 'Licenses', 'IT Support'],
    createdBy: 'Sohel Shaikh (IT Support)',
    updatedDate: '2026-09-20',
    updatedAt: '2026-09-20',
    views: 472,
    helpfulCount: 81,
    notHelpfulCount: 5,
    readTimeMinutes: 4,
    featured: true
  },
  {
    id: 'kb_05',
    title: 'Site Visit Expense Reimbursement & Per Diem Clearance',
    question: 'How to submit travel expense claim?',
    shortDescription: 'Instructions on itemized GST invoices, taxi receipts, and per diem claims with the Finance team.',
    answer: 'All out-of-pocket expenses incurred during client site visits, construction inspections, or municipal authority hearings must be submitted through Finance Support within 15 days of visit completion with original itemized GST invoices.',
    content: `### Permissible Expense Limits
- **Local Site Travel**: App-based taxi (Uber/Ola) or self-driven fuel bills with odometer readings.
- **Outstation Meals (Tier 1)**: INR 1,800/day allowance without alcohol.
- **Outstation Meals (Tier 2/3)**: INR 1,200/day allowance.

### Reimbursement Schedule
Finance reconciles claims every Thursday. Approved amounts are disbursed directly to employee bank accounts via NEFT on the subsequent Friday cycle.`,
    steps: [
      'Digitize and scan all original taxi, toll, hotel, and meal invoices into a single PDF',
      'Ensure the invoices carry the GST number of Ingrain Architects where applicable',
      'Raise a ticket under "Finance Support" with category "Expense Claim"',
      'Enter the project code (e.g., "PRJ-BKC-TOWER") and total claimed amount in INR',
      'Attach the scanned receipts and submit for controller approval'
    ],
    attachments: [
      {
        id: 'att_kb_fin_01',
        name: 'Expense_Claim_Template_2026.xlsx',
        size: '85 KB',
        type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
        uploadedAt: '2026-09-12T14:00:00.000Z',
        uploadedBy: 'Sachin Jachak'
      }
    ],
    relatedArticleIds: ['kb_03', 'kb_06'],
    category: 'Finance Queries',
    tags: ['Finance', 'Expense', 'Reimbursement', 'Travel', 'Claims'],
    createdBy: 'Sachin Jachak (Finance Support)',
    updatedDate: '2026-09-18',
    updatedAt: '2026-09-18',
    views: 388,
    helpfulCount: 64,
    notHelpfulCount: 2,
    readTimeMinutes: 3
  },
  {
    id: 'kb_06',
    title: 'Architectural Submission Drawings & Municipal Plotting Protocols',
    question: 'How to plot A0/A1 submission drawings?',
    shortDescription: 'Operating procedures for HP DesignJet plotters, pen style tables (CTB), and batch prints.',
    answer: 'The studio operates dedicated high-speed HP DesignJet plotters in Studio Wing A and Wing B. For municipal statutory sets (A0/A1), use the standardized INGRAIN_ARCH_2026.ctb pen settings to ensure regulatory line-weight compliance.',
    content: `### Plotter Stations
- **Plotter A (Studio Wing A)**: Bond paper 80gsm for internal design critiques.
- **Plotter B (Studio Wing B)**: 120gsm presentation paper and coated Mylar film for client sets.

### Submission Batch Protocols
If you need to print more than 10 sheets of A0 drawings, notify Keshav Ramane in Admin Support at least 3 hours prior to avoid roll depletion or paper jams during peak filing hours.`,
    steps: [
      'In AutoCAD / Revit, verify sheet size is configured to ISO A0 or A1',
      'Set plot style table to INGRAIN_ARCH_2026.ctb and verify line scales',
      'Send a single sheet test print to verify pen weight and margins',
      'For batches exceeding 10 sheets, log an Admin Support ticket to pre-book plotter queue',
      'Collect, trim, and fold blueprints according to municipal folding standards'
    ],
    attachments: [
      {
        id: 'att_kb_adm_01',
        name: 'INGRAIN_ARCH_2026.ctb',
        size: '14 KB',
        type: 'application/octet-stream',
        uploadedAt: '2026-09-05T12:00:00.000Z',
        uploadedBy: 'Keshav Ramane'
      }
    ],
    relatedArticleIds: ['kb_04', 'kb_07'],
    category: 'Admin Support',
    tags: ['Plotter', 'Printing', 'Admin', 'Blueprints', 'AutoCAD'],
    createdBy: 'Keshav Ramane (Admin Support)',
    updatedDate: '2026-09-24',
    updatedAt: '2026-09-24',
    views: 310,
    helpfulCount: 52,
    notHelpfulCount: 1,
    readTimeMinutes: 3
  },
  {
    id: 'kb_07',
    title: 'Project Archival & Central Server File Repository Standards',
    question: 'How to archive completed project files?',
    shortDescription: 'Rules for project file hierarchy, purging DWG/RVT files, and central NAS archiving.',
    answer: 'When a construction milestone or municipal approval phase completes, project teams must archive drawings, 3D models, consultant correspondence, and high-res renders to the central cold-storage NAS repository following company naming conventions.',
    content: `### Directory Structure Standard
\`\`\`
[PRJ_CODE]_[Project_Name]/
  ├── 01_Client_Brief_&_Site_Data/
  ├── 02_Design_Concepts_&_Renders/
  ├── 03_Municipal_Approvals_&_Statutory/
  ├── 04_Working_Drawings_GFC/
  │    ├── DWG_CAD/
  │    └── RVT_BIM/
  └── 05_Site_Inspection_Reports/
\`\`\`

### File Purging Prior to Archive
Purge all unreferenced blocks, materials, and layers. Detach unused CAD xrefs before locking files to read-only status.`,
    steps: [
      'Audit your local and project folders to eliminate duplicate backup files (.bak, .tmp, .0001.rvt)',
      'Purge and compact all Revit Central models and AutoCAD DWG sheets',
      'Create a ReadMe.txt with the final revision index and list of consultants',
      'Raise a Company Processes ticket to IT/Admin to transfer files to cold archival storage',
      'Verify file checksums once archived to confirm successful data integrity'
    ],
    attachments: [],
    relatedArticleIds: ['kb_04', 'kb_06'],
    category: 'Company Processes',
    tags: ['Archival', 'Processes', 'NAS', 'BIM', 'Storage'],
    createdBy: 'Rajesh Verma (Super Admin)',
    updatedDate: '2026-09-14',
    updatedAt: '2026-09-14',
    views: 295,
    helpfulCount: 46,
    notHelpfulCount: 2,
    readTimeMinutes: 4
  },
  {
    id: 'kb_08',
    title: 'Managing Consultant RFIs & Project Deliverable Timelines',
    question: 'What is the RFI turnaround protocol for structural & MEP consultants?',
    shortDescription: 'Project management procedures for tracking consultant queries and milestone deliverables.',
    answer: 'RFIs (Request for Information) received from structural, MEP, facade, and landscape engineering consultants must be logged with a 48-hour SLA to prevent construction delays on live job sites.',
    content: `### Escalation Matrix
- **Level 1 (0-24 Hours)**: Project Architect review and initial drawing clarification.
- **Level 2 (24-48 Hours)**: Lead Architect review and design change confirmation.
- **Level 3 (>48 Hours)**: Director intervention and client notification.`,
    steps: [
      'Log the consultant query with date, document reference number, and grid location',
      'Annotate the affected BIM model view or CAD section with revision clouds',
      'Draft the technical clarification with the engineering lead',
      'Issue the stamped RFI response document in PDF format',
      'Update the project deliverable tracking sheet on the studio server'
    ],
    attachments: [],
    relatedArticleIds: ['kb_07', 'kb_06'],
    category: 'Project Related Queries',
    tags: ['Projects', 'RFI', 'Consultants', 'Architecture', 'SLA'],
    createdBy: 'Rajesh Verma (Super Admin)',
    updatedDate: '2026-09-10',
    updatedAt: '2026-09-10',
    views: 260,
    helpfulCount: 39,
    notHelpfulCount: 1,
    readTimeMinutes: 3
  }
];

export const INITIAL_FAQ_SUGGESTIONS: FAQSuggestion[] = [
  {
    id: 'faq_sug_01',
    questionText: 'How to reset my email password?',
    frequencyCount: 52,
    similarQueries: [
      'reset email password',
      'forgot outlook password',
      'cannot login webmail',
      'password expired notification',
      'unlock my email account'
    ],
    status: 'pending',
    category: 'IT Support',
    suggestedAnswer: 'Navigate to the HelpDesk login screen and use the "Forgot password?" link, or authenticate through Microsoft 365 SSPR with your mobile OTP. For hardware token resets, contact Sohel Shaikh.',
    suggestedSteps: [
      'Click "Forgot password?" on the login page',
      'Enter your User ID / Work email address',
      'Enter the 6-digit verification code received on your mobile phone',
      'Set your new secure password (minimum 8 characters)'
    ],
    createdAt: '2026-09-29T14:00:00.000Z'
  },
  {
    id: 'faq_sug_02',
    questionText: 'Unable to login Outlook / Microsoft 365 credentials loop',
    frequencyCount: 41,
    similarQueries: [
      'outlook connection error',
      'outlook password prompt loop',
      'microsoft 365 license expired',
      'teams login failing repeatedly'
    ],
    status: 'pending',
    category: 'Software Guides',
    suggestedAnswer: 'Clear cached Microsoft Office credentials in Windows Credential Manager under Generic Credentials. Restart Outlook and re-authenticate with your primary corporate credentials.',
    suggestedSteps: [
      'Close Outlook and Microsoft Teams completely',
      'Open Windows Control Panel -> Credential Manager -> Windows Credentials',
      'Under Generic Credentials, remove all entries starting with "MicrosoftOffice16_Data"',
      'Relaunch Outlook and re-enter your corporate email and password'
    ],
    createdAt: '2026-09-28T11:30:00.000Z'
  },
  {
    id: 'faq_sug_03',
    questionText: 'How to claim site visit taxi expenses and Uber rides?',
    frequencyCount: 29,
    similarQueries: [
      'uber receipt reimbursement',
      'site transit allowance format',
      'taxi travel expense claim',
      'cab bill submission deadline'
    ],
    status: 'pending',
    category: 'Finance Queries',
    suggestedAnswer: 'Attach original digital receipts in PDF or JPEG format to a Finance Support ticket. Invoices must include GST details and site project code.',
    suggestedSteps: [
      'Download the official tax invoice PDF from the Uber/Ola app',
      'Raise a Finance Support ticket with category "Expense Claim"',
      'Attach all travel receipts and specify the project code',
      'Submit before the 25th of the month for month-end payroll credit'
    ],
    createdAt: '2026-09-27T16:45:00.000Z'
  },
  {
    id: 'faq_sug_04',
    questionText: 'Request dual-monitor for AutoCAD drafting & 3D modeling',
    frequencyCount: 18,
    similarQueries: [
      'extra monitor for floor 4',
      'second display screen request',
      'HDMI monitor cable',
      'dual screen setup for architect'
    ],
    status: 'pending',
    category: 'Admin Support',
    suggestedAnswer: 'Dual-monitor allocations for architectural CAD workstations are handled through Admin Support by Keshav Ramane based on studio desk availability and project requirement.',
    suggestedSteps: [
      'Verify available desk space in your studio wing',
      'Raise an "Asset Request" ticket under Admin Support',
      'Specify your workstation location and display port connection',
      'Admin team delivers and installs the display within 24 hours'
    ],
    createdAt: '2026-09-26T09:15:00.000Z'
  }
];

export const INITIAL_SEARCH_HISTORY: SearchHistoryEntry[] = [
  { id: 'sh_01', userId: 'usr_emp_01', searchText: 'How to reset password', timestamp: '2026-09-30T10:15:00.000Z', resultFound: true },
  { id: 'sh_02', userId: 'usr_emp_01', searchText: 'VPN not working', timestamp: '2026-09-30T09:40:00.000Z', resultFound: true },
  { id: 'sh_03', userId: 'usr_emp_02', searchText: 'Revit central model sync', timestamp: '2026-09-29T16:20:00.000Z', resultFound: true },
  { id: 'sh_04', userId: 'usr_emp_02', searchText: 'site visit per diem claim', timestamp: '2026-09-29T14:10:00.000Z', resultFound: true },
  { id: 'sh_05', userId: 'usr_emp_01', searchText: 'install rhino 8', timestamp: '2026-09-28T11:00:00.000Z', resultFound: true },
  { id: 'sh_06', userId: 'usr_emp_02', searchText: 'wifi connection floor 3', timestamp: '2026-09-28T09:30:00.000Z', resultFound: false },
  { id: 'sh_07', userId: 'usr_it_sohel', searchText: 'outlook password prompt loop', timestamp: '2026-09-27T15:20:00.000Z', resultFound: false },
  { id: 'sh_08', userId: 'usr_emp_01', searchText: 'plotter paper jam', timestamp: '2026-09-27T10:05:00.000Z', resultFound: true }
];

export const INITIAL_RESOURCE_PERMISSIONS: Record<AppRole, ResourcePermissionMatrix[]> = {
  'Super Admin': [
    { resource: 'Tickets', view: true, create: true, edit: true, delete: true },
    { resource: 'Users', view: true, create: true, edit: true, delete: true },
    { resource: 'Reports', view: true, create: true, edit: true, delete: true },
    { resource: 'Knowledge Base', view: true, create: true, edit: true, delete: true },
    { resource: 'Departments', view: true, create: true, edit: true, delete: true },
    { resource: 'System', view: true, create: true, edit: true, delete: true }
  ],
  'IT Support Agent': [
    { resource: 'Tickets', view: true, create: true, edit: true, delete: false },
    { resource: 'Users', view: true, create: false, edit: false, delete: false },
    { resource: 'Reports', view: true, create: false, edit: false, delete: false },
    { resource: 'Knowledge Base', view: true, create: true, edit: true, delete: false },
    { resource: 'Departments', view: true, create: false, edit: false, delete: false },
    { resource: 'System', view: false, create: false, edit: false, delete: false }
  ],
  'HR Support Agent': [
    { resource: 'Tickets', view: true, create: true, edit: true, delete: false },
    { resource: 'Users', view: true, create: false, edit: false, delete: false },
    { resource: 'Reports', view: true, create: false, edit: false, delete: false },
    { resource: 'Knowledge Base', view: true, create: true, edit: true, delete: false },
    { resource: 'Departments', view: true, create: false, edit: false, delete: false },
    { resource: 'System', view: false, create: false, edit: false, delete: false }
  ],
  'Admin Support Agent': [
    { resource: 'Tickets', view: true, create: true, edit: true, delete: false },
    { resource: 'Users', view: true, create: false, edit: false, delete: false },
    { resource: 'Reports', view: true, create: false, edit: false, delete: false },
    { resource: 'Knowledge Base', view: true, create: true, edit: true, delete: false },
    { resource: 'Departments', view: true, create: false, edit: false, delete: false },
    { resource: 'System', view: false, create: false, edit: false, delete: false }
  ],
  'Finance Support Agent': [
    { resource: 'Tickets', view: true, create: true, edit: true, delete: false },
    { resource: 'Users', view: true, create: false, edit: false, delete: false },
    { resource: 'Reports', view: true, create: false, edit: false, delete: false },
    { resource: 'Knowledge Base', view: true, create: true, edit: true, delete: false },
    { resource: 'Departments', view: true, create: false, edit: false, delete: false },
    { resource: 'System', view: false, create: false, edit: false, delete: false }
  ],
  'Contracts Support Agent': [
    { resource: 'Tickets', view: true, create: true, edit: true, delete: false },
    { resource: 'Users', view: true, create: false, edit: false, delete: false },
    { resource: 'Reports', view: true, create: false, edit: false, delete: false },
    { resource: 'Knowledge Base', view: true, create: true, edit: true, delete: false },
    { resource: 'Departments', view: true, create: false, edit: false, delete: false },
    { resource: 'System', view: false, create: false, edit: false, delete: false }
  ],
  'Travel Desk Agent': [
    { resource: 'Tickets', view: true, create: true, edit: true, delete: false },
    { resource: 'Users', view: true, create: false, edit: false, delete: false },
    { resource: 'Reports', view: true, create: false, edit: false, delete: false },
    { resource: 'Knowledge Base', view: true, create: true, edit: true, delete: false },
    { resource: 'Departments', view: true, create: false, edit: false, delete: false },
    { resource: 'System', view: false, create: false, edit: false, delete: false }
  ],
  'Employee': [
    { resource: 'Tickets', view: true, create: true, edit: false, delete: false },
    { resource: 'Users', view: false, create: false, edit: false, delete: false },
    { resource: 'Reports', view: false, create: false, edit: false, delete: false },
    { resource: 'Knowledge Base', view: true, create: false, edit: false, delete: false },
    { resource: 'Departments', view: false, create: false, edit: false, delete: false },
    { resource: 'System', view: false, create: false, edit: false, delete: false }
  ]
};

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
