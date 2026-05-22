export interface Lead {
  id: string;
  name: string;
  phone: string;
  email: string;
  service: string;
  subService: string;
  status: "new" | "contacted" | "qualified" | "converted" | "lost";
  assignedEmployee: string;
  driveLink: string;
  createdAt: string;
  documents: string[];
  notes: string;
  conversations: Conversation[];
}

export interface Conversation {
  id: string;
  sender: "lead" | "employee" | "bot";
  message: string;
  timestamp: string;
}

export interface Employee {
  id: string;
  name: string;
  role: string;
  email: string;
  assignedLeads: number;
  performance: number;
  whatsappStatus: "connected" | "disconnected" | "pending";
  avatar?: string;
}

export interface Workflow {
  id: string;
  name: string;
  description: string;
  status: "active" | "paused" | "draft";
  triggers: string;
  lastRun: string;
  runsToday: number;
}

export interface Activity {
  id: string;
  type: "lead_created" | "message_sent" | "status_changed" | "workflow_triggered" | "document_uploaded";
  description: string;
  timestamp: string;
  user: string;
}

export interface Document {
  id: string;
  name: string;
  type: string;
  size: string;
  uploadedBy: string;
  uploadedAt: string;
  leadId?: string;
  status: "verified" | "processing" | "uploaded";
}

export const leads: Lead[] = [
  {
    id: "lead-001",
    name: "Rahul Sharma",
    phone: "+91 98765 43210",
    email: "rahul.sharma@email.com",
    service: "Business Setup",
    subService: "Company Registration",
    status: "new",
    assignedEmployee: "emp-001",
    driveLink: "https://drive.google.com/folder/abc123",
    createdAt: "2024-01-15T10:30:00Z",
    documents: ["Aadhaar Card", "PAN Card"],
    notes: "Interested in pvt ltd registration. Budget: 25k-30k",
    conversations: [
      { id: "conv-001", sender: "lead", message: "Hi, I want to register a company", timestamp: "2024-01-15T10:30:00Z" },
      { id: "conv-002", sender: "bot", message: "Welcome to JAS! What type of company registration are you looking for?", timestamp: "2024-01-15T10:30:05Z" },
    ],
  },
  {
    id: "lead-002",
    name: "Priya Patel",
    phone: "+91 87654 32109",
    email: "priya.patel@email.com",
    service: "Tax Filing",
    subService: "GST Registration",
    status: "contacted",
    assignedEmployee: "emp-002",
    driveLink: "https://drive.google.com/folder/def456",
    createdAt: "2024-01-14T14:20:00Z",
    documents: ["Business Proof", "Bank Statement"],
    notes: "Needs GST registration for new e-commerce business",
    conversations: [
      { id: "conv-003", sender: "lead", message: "Need GST registration urgently", timestamp: "2024-01-14T14:20:00Z" },
      { id: "conv-004", sender: "employee", message: "Sure, I can help. Please share your business details.", timestamp: "2024-01-14T14:25:00Z" },
    ],
  },
  {
    id: "lead-003",
    name: "Amit Kumar",
    phone: "+91 76543 21098",
    email: "amit.kumar@email.com",
    service: "Business Setup",
    subService: "Trademark Registration",
    status: "qualified",
    assignedEmployee: "emp-001",
    driveLink: "https://drive.google.com/folder/ghi789",
    createdAt: "2024-01-13T09:15:00Z",
    documents: ["Logo File", "Brand Description"],
    notes: "Wants to trademark brand name and logo for clothing line",
    conversations: [
      { id: "conv-005", sender: "lead", message: "I need to trademark my brand", timestamp: "2024-01-13T09:15:00Z" },
      { id: "conv-006", sender: "bot", message: "Great! Let me connect you with our trademark specialist.", timestamp: "2024-01-13T09:15:10Z" },
      { id: "conv-007", sender: "employee", message: "Hi Amit, I am your trademark specialist. Let us discuss your requirements.", timestamp: "2024-01-13T09:20:00Z" },
    ],
  },
  {
    id: "lead-004",
    name: "Sneha Reddy",
    phone: "+91 65432 10987",
    email: "sneha.reddy@email.com",
    service: "Compliance",
    subService: "Annual Filing",
    status: "converted",
    assignedEmployee: "emp-003",
    driveLink: "https://drive.google.com/folder/jkl012",
    createdAt: "2024-01-12T16:45:00Z",
    documents: ["Balance Sheet", "P&L Statement", "Director KYC"],
    notes: "Annual compliance for FY 2023-24. Payment received.",
    conversations: [
      { id: "conv-008", sender: "lead", message: "Need help with annual filing", timestamp: "2024-01-12T16:45:00Z" },
      { id: "conv-009", sender: "employee", message: "I will handle your annual filing. Sending document checklist.", timestamp: "2024-01-12T16:50:00Z" },
    ],
  },
  {
    id: "lead-005",
    name: "Vikram Singh",
    phone: "+91 54321 09876",
    email: "vikram.singh@email.com",
    service: "Tax Filing",
    subService: "ITR Filing",
    status: "lost",
    assignedEmployee: "emp-002",
    driveLink: "",
    createdAt: "2024-01-11T11:00:00Z",
    documents: [],
    notes: "Was interested but found cheaper service elsewhere",
    conversations: [
      { id: "conv-010", sender: "lead", message: "How much for ITR filing?", timestamp: "2024-01-11T11:00:00Z" },
      { id: "conv-011", sender: "bot", message: "Our ITR filing starts at Rs 999. Would you like to know more?", timestamp: "2024-01-11T11:00:05Z" },
    ],
  },
  {
    id: "lead-006",
    name: "Anjali Mehta",
    phone: "+91 43210 98765",
    email: "anjali.mehta@email.com",
    service: "Business Setup",
    subService: "LLP Registration",
    status: "new",
    assignedEmployee: "emp-004",
    driveLink: "https://drive.google.com/folder/mno345",
    createdAt: "2024-01-15T08:00:00Z",
    documents: ["Partner Agreement Draft"],
    notes: "Two partners, tech consulting business",
    conversations: [
      { id: "conv-012", sender: "lead", message: "Want to register an LLP", timestamp: "2024-01-15T08:00:00Z" },
    ],
  },
  {
    id: "lead-007",
    name: "Deepak Verma",
    phone: "+91 32109 87654",
    email: "deepak.verma@email.com",
    service: "Compliance",
    subService: "ROC Filing",
    status: "contacted",
    assignedEmployee: "emp-003",
    driveLink: "https://drive.google.com/folder/pqr678",
    createdAt: "2024-01-14T12:30:00Z",
    documents: ["Board Resolution", "Form MGT-7"],
    notes: "Quarterly ROC filing for existing company",
    conversations: [
      { id: "conv-013", sender: "lead", message: "Need ROC filing done", timestamp: "2024-01-14T12:30:00Z" },
      { id: "conv-014", sender: "employee", message: "Sure, sending the requirements list now.", timestamp: "2024-01-14T12:35:00Z" },
    ],
  },
  {
    id: "lead-008",
    name: "Kavitha Nair",
    phone: "+91 21098 76543",
    email: "kavitha.nair@email.com",
    service: "Tax Filing",
    subService: "TDS Return",
    status: "qualified",
    assignedEmployee: "emp-005",
    driveLink: "https://drive.google.com/folder/stu901",
    createdAt: "2024-01-13T15:45:00Z",
    documents: ["Form 16", "Salary Slips"],
    notes: "Regular TDS filing required for small business with 10 employees",
    conversations: [
      { id: "conv-015", sender: "lead", message: "Need TDS return filing for Q3", timestamp: "2024-01-13T15:45:00Z" },
      { id: "conv-016", sender: "employee", message: "I can help with that. What is your TAN number?", timestamp: "2024-01-13T15:50:00Z" },
    ],
  },
  {
    id: "lead-009",
    name: "Suresh Iyer",
    phone: "+91 10987 65432",
    email: "suresh.iyer@email.com",
    service: "Business Setup",
    subService: "FSSAI License",
    status: "new",
    assignedEmployee: "emp-004",
    driveLink: "https://drive.google.com/folder/vwx234",
    createdAt: "2024-01-15T07:30:00Z",
    documents: [],
    notes: "Starting a cloud kitchen, needs FSSAI license",
    conversations: [
      { id: "conv-017", sender: "lead", message: "Need FSSAI license for food business", timestamp: "2024-01-15T07:30:00Z" },
      { id: "conv-018", sender: "bot", message: "We can help with FSSAI licensing. What type of food business are you starting?", timestamp: "2024-01-15T07:30:05Z" },
    ],
  },
  {
    id: "lead-010",
    name: "Meera Joshi",
    phone: "+91 09876 54321",
    email: "meera.joshi@email.com",
    service: "Compliance",
    subService: "GST Return",
    status: "contacted",
    assignedEmployee: "emp-005",
    driveLink: "https://drive.google.com/folder/yza567",
    createdAt: "2024-01-14T09:00:00Z",
    documents: ["Sales Register", "Purchase Register"],
    notes: "Monthly GST return filing service needed",
    conversations: [
      { id: "conv-019", sender: "lead", message: "Need help with monthly GST returns", timestamp: "2024-01-14T09:00:00Z" },
      { id: "conv-020", sender: "employee", message: "Happy to help! What is your current GST turnover?", timestamp: "2024-01-14T09:10:00Z" },
    ],
  },
  {
    id: "lead-011",
    name: "Raj Kapoor",
    phone: "+91 99887 76655",
    email: "raj.kapoor@email.com",
    service: "Business Setup",
    subService: "Import Export Code",
    status: "qualified",
    assignedEmployee: "emp-001",
    driveLink: "https://drive.google.com/folder/bcd890",
    createdAt: "2024-01-12T13:20:00Z",
    documents: ["Business PAN", "Bank Certificate"],
    notes: "Exporting textiles, needs IEC urgently",
    conversations: [
      { id: "conv-021", sender: "lead", message: "Need Import Export Code for textile business", timestamp: "2024-01-12T13:20:00Z" },
      { id: "conv-022", sender: "employee", message: "IEC can be processed in 3-5 days. Let me guide you.", timestamp: "2024-01-12T13:25:00Z" },
    ],
  },
  {
    id: "lead-012",
    name: "Fatima Khan",
    phone: "+91 88776 65544",
    email: "fatima.khan@email.com",
    service: "Tax Filing",
    subService: "Tax Planning",
    status: "new",
    assignedEmployee: "emp-002",
    driveLink: "",
    createdAt: "2024-01-15T11:15:00Z",
    documents: [],
    notes: "High net worth individual, looking for tax saving strategies",
    conversations: [
      { id: "conv-023", sender: "lead", message: "Need help with tax planning for this year", timestamp: "2024-01-15T11:15:00Z" },
    ],
  },
];

export const employees: Employee[] = [
  {
    id: "emp-001",
    name: "Arjun Desai",
    role: "Business Registration Specialist",
    email: "arjun@jas.com",
    assignedLeads: 4,
    performance: 92,
    whatsappStatus: "connected",
  },
  {
    id: "emp-002",
    name: "Nisha Gupta",
    role: "Tax Consultant",
    email: "nisha@jas.com",
    assignedLeads: 3,
    performance: 88,
    whatsappStatus: "connected",
  },
  {
    id: "emp-003",
    name: "Ravi Shankar",
    role: "Compliance Manager",
    email: "ravi@jas.com",
    assignedLeads: 2,
    performance: 95,
    whatsappStatus: "disconnected",
  },
  {
    id: "emp-004",
    name: "Pooja Agarwal",
    role: "License & Permit Specialist",
    email: "pooja@jas.com",
    assignedLeads: 2,
    performance: 85,
    whatsappStatus: "connected",
  },
  {
    id: "emp-005",
    name: "Karthik Menon",
    role: "Tax Return Specialist",
    email: "karthik@jas.com",
    assignedLeads: 2,
    performance: 90,
    whatsappStatus: "pending",
  },
  {
    id: "emp-006",
    name: "Divya Krishnan",
    role: "Senior Accountant",
    email: "divya@jas.com",
    assignedLeads: 1,
    performance: 91,
    whatsappStatus: "connected",
  },
];

export const workflows: Workflow[] = [
  {
    id: "wf-001",
    name: "New Lead Welcome",
    description: "Sends welcome message when a new lead is created via WhatsApp",
    status: "active",
    triggers: "Lead Created",
    lastRun: "2024-01-15T10:30:00Z",
    runsToday: 8,
  },
  {
    id: "wf-002",
    name: "Follow-up Reminder",
    description: "Sends reminder to assigned employee if no response in 24 hours",
    status: "active",
    triggers: "Time-based (24h)",
    lastRun: "2024-01-15T09:00:00Z",
    runsToday: 3,
  },
  {
    id: "wf-003",
    name: "Document Collection",
    description: "Automated document request flow after lead qualification",
    status: "active",
    triggers: "Status Changed to Qualified",
    lastRun: "2024-01-14T16:20:00Z",
    runsToday: 2,
  },
  {
    id: "wf-004",
    name: "Payment Confirmation",
    description: "Sends payment receipt and next steps after successful payment",
    status: "paused",
    triggers: "Payment Received",
    lastRun: "2024-01-13T14:00:00Z",
    runsToday: 0,
  },
  {
    id: "wf-005",
    name: "Lead Scoring",
    description: "Automatically scores and prioritizes leads based on engagement",
    status: "draft",
    triggers: "Message Received",
    lastRun: "",
    runsToday: 0,
  },
  {
    id: "wf-006",
    name: "Service Completion Notification",
    description: "Notifies lead when their service is completed with delivery details",
    status: "active",
    triggers: "Service Marked Complete",
    lastRun: "2024-01-15T08:45:00Z",
    runsToday: 1,
  },
];

export const activities: Activity[] = [
  {
    id: "act-001",
    type: "lead_created",
    description: "New lead Rahul Sharma added via WhatsApp",
    timestamp: "2024-01-15T10:30:00Z",
    user: "System",
  },
  {
    id: "act-002",
    type: "message_sent",
    description: "Welcome message sent to Rahul Sharma",
    timestamp: "2024-01-15T10:30:05Z",
    user: "Bot",
  },
  {
    id: "act-003",
    type: "status_changed",
    description: "Priya Patel status changed to Contacted",
    timestamp: "2024-01-14T14:25:00Z",
    user: "Nisha Gupta",
  },
  {
    id: "act-004",
    type: "workflow_triggered",
    description: "Follow-up Reminder workflow triggered for 3 leads",
    timestamp: "2024-01-15T09:00:00Z",
    user: "System",
  },
  {
    id: "act-005",
    type: "document_uploaded",
    description: "Sneha Reddy uploaded Balance Sheet",
    timestamp: "2024-01-14T17:00:00Z",
    user: "Sneha Reddy",
  },
  {
    id: "act-006",
    type: "lead_created",
    description: "New lead Anjali Mehta added via WhatsApp",
    timestamp: "2024-01-15T08:00:00Z",
    user: "System",
  },
  {
    id: "act-007",
    type: "message_sent",
    description: "Document request sent to Amit Kumar",
    timestamp: "2024-01-14T10:15:00Z",
    user: "Arjun Desai",
  },
  {
    id: "act-008",
    type: "status_changed",
    description: "Sneha Reddy status changed to Converted",
    timestamp: "2024-01-12T17:00:00Z",
    user: "Ravi Shankar",
  },
  {
    id: "act-009",
    type: "workflow_triggered",
    description: "New Lead Welcome workflow triggered for Suresh Iyer",
    timestamp: "2024-01-15T07:30:00Z",
    user: "System",
  },
  {
    id: "act-010",
    type: "document_uploaded",
    description: "Deepak Verma uploaded Board Resolution",
    timestamp: "2024-01-14T13:00:00Z",
    user: "Deepak Verma",
  },
];

export const documents: Document[] = [
  {
    id: "doc-001",
    name: "Aadhaar Card - Rahul Sharma",
    type: "Identity Proof",
    size: "2.3 MB",
    uploadedBy: "Rahul Sharma",
    uploadedAt: "2024-01-15T10:35:00Z",
    leadId: "lead-001",
    status: "verified",
  },
  {
    id: "doc-002",
    name: "PAN Card - Rahul Sharma",
    type: "Identity Proof",
    size: "1.1 MB",
    uploadedBy: "Rahul Sharma",
    uploadedAt: "2024-01-15T10:36:00Z",
    leadId: "lead-001",
    status: "verified",
  },
  {
    id: "doc-003",
    name: "Business Proof - Priya Patel",
    type: "Business Document",
    size: "3.5 MB",
    uploadedBy: "Priya Patel",
    uploadedAt: "2024-01-14T14:30:00Z",
    leadId: "lead-002",
    status: "verified",
  },
  {
    id: "doc-004",
    name: "Balance Sheet FY23-24 - Sneha Reddy",
    type: "Financial Document",
    size: "4.2 MB",
    uploadedBy: "Sneha Reddy",
    uploadedAt: "2024-01-14T17:00:00Z",
    leadId: "lead-004",
    status: "processing",
  },
  {
    id: "doc-005",
    name: "Board Resolution - Deepak Verma",
    type: "Legal Document",
    size: "1.8 MB",
    uploadedBy: "Deepak Verma",
    uploadedAt: "2024-01-14T13:00:00Z",
    leadId: "lead-007",
    status: "processing",
  },
  {
    id: "doc-006",
    name: "Partner Agreement Draft - Anjali Mehta",
    type: "Legal Document",
    size: "2.7 MB",
    uploadedBy: "Anjali Mehta",
    uploadedAt: "2024-01-15T08:05:00Z",
    leadId: "lead-006",
    status: "uploaded",
  },
  {
    id: "doc-007",
    name: "Logo File - Amit Kumar",
    type: "Brand Asset",
    size: "5.1 MB",
    uploadedBy: "Amit Kumar",
    uploadedAt: "2024-01-13T09:20:00Z",
    leadId: "lead-003",
    status: "uploaded",
  },
  {
    id: "doc-008",
    name: "Form 16 - Kavitha Nair",
    type: "Tax Document",
    size: "0.9 MB",
    uploadedBy: "Kavitha Nair",
    uploadedAt: "2024-01-13T16:00:00Z",
    leadId: "lead-008",
    status: "uploaded",
  },
];

export const analyticsData = {
  totalLeads: 156,
  convertedLeads: 43,
  activeWorkflows: 4,
  messagesSentToday: 127,
  conversionRate: 27.6,
  avgResponseTime: "4.2 min",
  revenueThisMonth: 485000,
  leadGrowth: 12.5,
};
