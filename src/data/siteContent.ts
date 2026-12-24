export interface PricingItem {
  id: string;
  name: string;
  label: string;
  priceDisplay: string;
  priceNote: string;
  description: string;
  scopePoints: string[];
  ctaLabel: string;
  inquiryTopic: string;
}

export interface ServiceItem {
  id: string;
  index: string;
  title: string;
  summary: string;
  capabilities: string[];
  visualType: 'whatsapp' | 'voice' | 'multi-agent' | 'lead' | 'custom' | 'website';
  ctaLabel: string;
  inquiryTopic: string;
}

export interface WorkflowStep {
  id: number;
  code: string;
  title: string;
  shortTitle: string;
  description: string;
  actor: string;
  systemNote: string;
  preview: {
    heading: string;
    meta: string;
    lines: { label: string; value: string; tone?: 'default' | 'accent' | 'muted' }[];
  };
}

export interface IndustryItem {
  id: string;
  name: string;
  headline: string;
  problem: string;
  solution: string;
  exampleFlow: string[];
}

export interface ProcessStep {
  number: string;
  title: string;
  summary: string;
  deliverable: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const AGENCY_NAME = 'Automation Normie';

export const NAV_LINKS = [
  { label: 'Services', href: '#services' },
  { label: 'Workflow', href: '#workflow-demo' },
  { label: 'Industries', href: '#industries' },
  { label: 'Process', href: '#process' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'FAQ', href: '#faq' },
];

export const INTEGRATIONS = [
  'WhatsApp Business API',
  'HubSpot CRM',
  'Zoho CRM',
  'Salesforce',
  'Google Calendar',
  'Google Sheets',
  'Slack',
  'Notion',
  'Airtable',
  'REST APIs',
  'Webhooks',
  'Custom Databases',
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'whatsapp-agents',
    index: '01',
    title: 'WhatsApp AI Agents',
    summary:
      'Conversational assistants built on WhatsApp Business that reply promptly, collect context, and move enquiries forward while handing complex cases to your team.',
    capabilities: [
      'Respond to incoming customer enquiries',
      'Qualify leads with structured questions',
      'Answer frequently asked questions from approved knowledge',
      'Handle appointment requests and send follow-ups',
      'Route conversations to human representatives when needed',
    ],
    visualType: 'whatsapp',
    ctaLabel: 'Discuss WhatsApp Automation',
    inquiryTopic: 'WhatsApp AI Agent',
  },
  {
    id: 'voice-agents',
    index: '02',
    title: 'AI Voice Calling Agents',
    summary:
      'Voice workflows for inbound questions and scheduled outbound outreach, designed with clear fallback paths to your staff whenever a live person is required.',
    capabilities: [
      'Handle inbound customer enquiries by phone',
      'Run outbound lead follow-up calls',
      'Deliver appointment reminders and confirmations',
      'Capture qualification details into your CRM',
      'Transfer calls to human representatives when appropriate',
    ],
    visualType: 'voice',
    ctaLabel: 'Discuss Voice Calling',
    inquiryTopic: 'Single AI Voice Calling Agent',
  },
  {
    id: 'multi-agent',
    index: '03',
    title: 'Multi-Agent AI Systems',
    summary:
      'Rather than forcing one prompt to do every job, we coordinate focused agents through structured workflows so each stage stays predictable, auditable, and easier to maintain.',
    capabilities: [
      'Lead qualification agent gathers intent and timeline',
      'Customer support agent handles approved service questions',
      'Appointment scheduling agent coordinates available slots',
      'Follow-up agent tracks pending replies and reminders',
      'Operations assistant updates records and notifies staff',
    ],
    visualType: 'multi-agent',
    ctaLabel: 'Explore Multi-Agent Architecture',
    inquiryTopic: 'Multi-Agent Automation System',
  },
  {
    id: 'lead-management',
    index: '04',
    title: 'Lead Management Automation',
    summary:
      'Keep every enquiry organized from first contact to booked conversation, reducing dropped messages and manual spreadsheet updates.',
    capabilities: [
      'Capture leads from forms, chat, and WhatsApp',
      'Standardize qualification criteria',
      'Synchronize structured records with your CRM',
      'Trigger timed follow-ups based on status',
      'Route leads and manage appointment handoffs',
    ],
    visualType: 'lead',
    ctaLabel: 'Plan Lead Automation',
    inquiryTopic: 'Custom Automation Systems',
  },
  {
    id: 'custom-automation',
    index: '05',
    title: 'Custom Business Automation',
    summary:
      'Connect the tools, APIs, CRMs, and internal processes your team already relies on to cut repetitive copy-paste work across departments.',
    capabilities: [
      'API and webhook integrations across existing software',
      'Data syncing between forms, CRMs, and internal sheets',
      'Automated notifications and approval routing',
      'Custom logic built around your operating rules',
    ],
    visualType: 'custom',
    ctaLabel: 'Scope Custom Workflow',
    inquiryTopic: 'Custom Automation Systems',
  },
  {
    id: 'website-development',
    index: '06',
    title: 'Website Design & Development',
    summary:
      'Business websites, landing pages, and custom web experiences engineered for clarity, speed, and direct integration with your enquiry and automation workflows.',
    capabilities: [
      'Service and company websites with clear structure',
      'Conversion-focused landing pages for campaigns',
      'Responsive interfaces built for desktop and mobile',
      'Direct connection to CRM and automation endpoints',
    ],
    visualType: 'website',
    ctaLabel: 'Request Website Quotation',
    inquiryTopic: 'Website Design & Development',
  },
];

export const WORKFLOW_STEPS: WorkflowStep[] = [
  {
    id: 1,
    code: 'STEP 01',
    title: 'Customer Inquiry',
    shortTitle: 'Inquiry',
    description:
      'A prospective customer sends a WhatsApp message asking about availability and pricing for a consultation.',
    actor: 'WhatsApp Business Webhook',
    systemNote: 'Message payload received and matched to the active enquiry flow.',
    preview: {
      heading: 'Incoming WhatsApp Message',
      meta: 'Illustrative Example',
      lines: [
        { label: 'Channel', value: 'WhatsApp Business' },
        { label: 'Sender', value: 'Prospective Client (Redacted)' },
        { label: 'Message', value: '"Hi, can I book a consultation for next week?"', tone: 'accent' },
        { label: 'Status', value: 'Queued for assistant response', tone: 'muted' },
      ],
    },
  },
  {
    id: 2,
    code: 'STEP 02',
    title: 'AI Response',
    shortTitle: 'AI Reply',
    description:
      'The assistant understands the intent, responds using approved business guidelines, and asks one clear follow-up question.',
    actor: 'WhatsApp AI Assistant',
    systemNote: 'Response generated strictly within configured service scope and tone.',
    preview: {
      heading: 'Structured Assistant Reply',
      meta: 'Illustrative Example',
      lines: [
        { label: 'Detected Intent', value: 'Consultation Request' },
        { label: 'Reply Sent', value: '"Happy to help arrange that. Which service are you looking into, and which day suits you best?"', tone: 'accent' },
        { label: 'Escalation Check', value: 'No human handover required yet', tone: 'muted' },
      ],
    },
  },
  {
    id: 3,
    code: 'STEP 03',
    title: 'Lead Qualification',
    shortTitle: 'Qualify',
    description:
      'Through natural back-and-forth, the system collects the key fields your team needs before spending time on a call.',
    actor: 'Qualification Agent',
    systemNote: 'Free-text answers are parsed into consistent CRM properties.',
    preview: {
      heading: 'Captured Qualification Fields',
      meta: 'Illustrative Example',
      lines: [
        { label: 'Requirement', value: 'Inquiry & booking workflow' },
        { label: 'Preferred Day', value: 'Tuesday afternoon' },
        { label: 'Current Tool', value: 'Spreadsheets + WhatsApp' },
        { label: 'Readiness', value: 'Qualified for consultation', tone: 'accent' },
      ],
    },
  },
  {
    id: 4,
    code: 'STEP 04',
    title: 'CRM Synchronization',
    shortTitle: 'CRM Sync',
    description:
      'Contact details, requirement summary, and conversation context are written to your CRM and routed to the right owner.',
    actor: 'CRM Integration Layer',
    systemNote: 'Prevents duplicate entries and keeps the team working from one record.',
    preview: {
      heading: 'CRM Record Updated',
      meta: 'Illustrative Example',
      lines: [
        { label: 'Contact Record', value: 'Created / Updated' },
        { label: 'Pipeline Stage', value: 'Qualified Enquiry', tone: 'accent' },
        { label: 'Assigned To', value: 'Consultations Queue' },
        { label: 'Summary Note', value: 'Attached from WhatsApp thread', tone: 'muted' },
      ],
    },
  },
  {
    id: 5,
    code: 'STEP 05',
    title: 'Follow-up',
    shortTitle: 'Follow-up',
    description:
      'If the customer pauses mid-conversation, the configured workflow sends a polite reminder or pauses automatically once they reply.',
    actor: 'Follow-up Workflow',
    systemNote: 'Follow-up rules stop immediately if a human takes over the chat.',
    preview: {
      heading: 'Conditional Follow-up Rule',
      meta: 'Illustrative Example',
      lines: [
        { label: 'Condition', value: 'No reply after configured window' },
        { label: 'Action', value: 'Send short confirmation check-in', tone: 'accent' },
        { label: 'Safety Stop', value: 'Halts on reply or team takeover', tone: 'muted' },
      ],
    },
  },
  {
    id: 6,
    code: 'STEP 06',
    title: 'Appointment',
    shortTitle: 'Booking',
    description:
      'An open time slot is selected, the calendar invite is created, and a clear confirmation message goes out on WhatsApp.',
    actor: 'Scheduling Agent',
    systemNote: 'Calendar event and WhatsApp confirmation stay synchronized.',
    preview: {
      heading: 'Appointment Confirmed',
      meta: 'Illustrative Example',
      lines: [
        { label: 'Calendar Slot', value: 'Tuesday, 3:00 PM' },
        { label: 'Confirmation', value: 'Sent via WhatsApp message', tone: 'accent' },
        { label: 'Internal Alert', value: 'Team notified with enquiry brief' },
        { label: 'Reminder', value: 'Queued ahead of meeting time', tone: 'muted' },
      ],
    },
  },
];

export const INDUSTRIES: IndustryItem[] = [
  {
    id: 'real-estate',
    name: 'Real Estate',
    headline: 'Stop losing property enquiries to delayed callbacks.',
    problem:
      'Listing leads arrive after hours and across multiple portals. By the time an agent responds manually, buyers have already moved on to another broker.',
    solution:
      'A WhatsApp and voice workflow responds immediately, confirms budget, preferred location, and timeline, updates the CRM, and books site visits with the assigned advisor.',
    exampleFlow: ['Listing enquiry', 'Budget & location check', 'CRM routing', 'Site visit booking'],
  },
  {
    id: 'healthcare',
    name: 'Clinics & Healthcare',
    headline: 'Reduce front-desk phone bottlenecks and missed visits.',
    problem:
      'Reception teams spend hours answering repeat questions about timings, directions, and slot availability while callers wait on hold.',
    solution:
      'An assistant handles routine questions, gathers preferred appointment times, sends reminders before visits, and escalates urgent or clinical questions straight to staff.',
    exampleFlow: ['Appointment request', 'Timing check', 'Staff handover if urgent', 'Visit reminder'],
  },
  {
    id: 'ecommerce',
    name: 'E-commerce',
    headline: 'Answer repeat order questions without piling up tickets.',
    problem:
      'Teams repeatedly look up order status, shipping timelines, and return policies by hand during busy sales periods.',
    solution:
      'Automated chat workflows answer common policy questions, look up order details through API connections, and pass exceptions or refund approvals to a human agent.',
    exampleFlow: ['Order status chat', 'API lookup', 'Policy answer', 'Exception escalation'],
  },
  {
    id: 'professional-services',
    name: 'Professional Services',
    headline: 'Walk into discovery calls with context already gathered.',
    problem:
      'Consultants, agencies, and advisory firms lose billable time replying to unqualified enquiries and chasing scheduling emails.',
    solution:
      'A qualification flow collects project scope, urgency, and contact details before routing serious prospects directly to a calendar link and CRM brief.',
    exampleFlow: ['Website or WhatsApp lead', 'Scope intake', 'CRM brief', 'Calendar booking'],
  },
  {
    id: 'education',
    name: 'Education',
    headline: 'Guide prospective students through admissions questions.',
    problem:
      'Admissions teams face spikes in repetitive questions about course structure, batch schedules, fees, and counseling sessions.',
    solution:
      'Conversational agents share approved course information, capture student preferences, schedule counseling calls, and send follow-up reminders.',
    exampleFlow: ['Course enquiry', 'Batch info shared', 'Counselor handoff', 'Call reminder'],
  },
  {
    id: 'local-businesses',
    name: 'Local Businesses',
    headline: 'Stay responsive even when you are with a customer.',
    problem:
      'Service businesses often miss calls and WhatsApp messages during busy hours, resulting in lost bookings and manual callback lists.',
    solution:
      'Automated WhatsApp replies and voice follow-ups acknowledge enquiries immediately, collect service details, and log requests for your team to confirm.',
    exampleFlow: ['Missed call / message', 'Instant WhatsApp reply', 'Details captured', 'Booking confirmed'],
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '01',
    title: 'Discovery',
    summary:
      'We map your current workflow, channels, and bottlenecks to identify which repetitive tasks are worth automating first.',
    deliverable: 'Workflow audit & priority list',
  },
  {
    number: '02',
    title: 'Planning',
    summary:
      'We define the automation architecture, required API and CRM integrations, message guidelines, and human handover rules.',
    deliverable: 'Technical scope & flow blueprint',
  },
  {
    number: '03',
    title: 'Development',
    summary:
      'We build the agents, workflow connections, CRM syncing logic, and interface components around your approved scope.',
    deliverable: 'Configured agents & integrations',
  },
  {
    number: '04',
    title: 'Testing',
    summary:
      'We test real conversation scenarios, edge cases, fallback paths, and human takeover conditions before going live.',
    deliverable: 'Validated test checklist',
  },
  {
    number: '05',
    title: 'Deployment and Support',
    summary:
      'We deploy the system into your operating environment and provide ongoing maintenance and support within the agreed scope.',
    deliverable: 'Live rollout & handover guide',
  },
];

/**
 * Configurable preliminary pricing table.
 * Update prices, labels, or descriptions here without touching component code.
 * Note: Pricing period is intentionally omitted until confirmed.
 */
export const PRICING_ITEMS: PricingItem[] = [
  {
    id: 'whatsapp-agent',
    name: 'WhatsApp AI Agent',
    label: 'Starting price',
    priceDisplay: '₹30,000',
    priceNote: 'Final quote depends on workflow depth and integrations.',
    description:
      'A focused WhatsApp assistant configured to answer approved questions, qualify enquiries, send follow-ups, and hand off to your team.',
    scopePoints: [
      'WhatsApp enquiry handling & FAQ logic',
      'Lead qualification questions',
      'Appointment request capture',
      'Human handover routing',
    ],
    ctaLabel: 'Enquire About WhatsApp Agent',
    inquiryTopic: 'WhatsApp AI Agent',
  },
  {
    id: 'voice-agent',
    name: 'Single AI Voice Calling Agent',
    label: 'Starting price',
    priceDisplay: '₹30,000',
    priceNote: 'Final quote depends on call flows, language, and integrations.',
    description:
      'A dedicated voice calling agent designed for inbound enquiries, outbound follow-ups, reminders, or structured qualification calls.',
    scopePoints: [
      'Inbound or outbound call workflow',
      'Qualification or reminder scripting',
      'CRM call outcome logging',
      'Escalation path to your team',
    ],
    ctaLabel: 'Enquire About Voice Agent',
    inquiryTopic: 'Single AI Voice Calling Agent',
  },
  {
    id: 'multi-agent-system',
    name: 'Multi-Agent Automation System',
    label: 'Indicative range',
    priceDisplay: '₹60,000–₹70,000',
    priceNote: 'Indicative range based on agent count and system complexity.',
    description:
      'Multiple specialized agents coordinated through shared workflows, covering qualification, support, scheduling, follow-up, and CRM updates.',
    scopePoints: [
      'Coordinated specialized agents',
      'Cross-channel workflow routing',
      'Structured CRM synchronization',
      'Fallback & human handover rules',
    ],
    ctaLabel: 'Discuss Multi-Agent Scope',
    inquiryTopic: 'Multi-Agent Automation System',
  },
  {
    id: 'custom-automation',
    name: 'Custom Automation Systems',
    label: 'Quotation',
    priceDisplay: 'Custom',
    priceNote: 'Scoped individually after reviewing your tools and requirements.',
    description:
      'Tailored integrations connecting internal apps, APIs, CRMs, databases, and operational processes beyond a standard agent setup.',
    scopePoints: [
      'API & webhook orchestration',
      'Multi-tool data synchronization',
      'Custom business logic & approvals',
      'Defined testing & rollout plan',
    ],
    ctaLabel: 'Request Custom Quotation',
    inquiryTopic: 'Custom Automation Systems',
  },
];

export const WEBSITE_PRICING_NOTE = {
  name: 'Website Design & Development',
  description:
    'Need a business website, landing page, or web interface connected directly to your automation workflows? Website packages are quoted based on page scope and requirements.',
  ctaLabel: 'Request Website Quotation',
  inquiryTopic: 'Website Design & Development',
};

export const TRUST_PRINCIPLES = [
  {
    title: 'Built around actual requirements',
    body: 'Every workflow starts with how your team currently handles enquiries, calls, and data instead of forcing a rigid template.',
  },
  {
    title: 'Clear implementation scope',
    body: 'We outline what will be built, which tools connect, and what sits outside scope before development begins.',
  },
  {
    title: 'Existing tool & API integration',
    body: 'Automations are designed to work alongside the CRMs, calendars, sheets, and APIs your staff already use.',
  },
  {
    title: 'Testing before deployment',
    body: 'We test normal paths, unexpected messages, and fallback behavior prior to putting any assistant in front of customers.',
  },
  {
    title: 'Human handover where appropriate',
    body: 'Sensitive requests, edge cases, and exceptions route cleanly to your team rather than leaving customers stuck in a loop.',
  },
  {
    title: 'Transparent communication & support',
    body: 'Progress, limitations, and ongoing maintenance options are agreed clearly upfront with no hidden claims.',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'What is an AI automation system?',
    answer:
      'It is a connected workflow that combines conversational AI (for chat or voice) with your business tools such as CRMs, calendars, and spreadsheets. Instead of a team member replying to every routine message and copying details by hand, the system handles defined steps and involves a human when judgment is needed.',
  },
  {
    question: 'Can you build a WhatsApp AI assistant for my business?',
    answer:
      'Yes. We design and build WhatsApp assistants that respond to enquiries, answer approved FAQs, qualify leads, collect appointment requests, send follow-ups, and route conversations to your staff when required.',
  },
  {
    question: 'Can AI agents make and receive calls?',
    answer:
      'Yes, voice calling agents can be configured for inbound customer enquiries, outbound follow-ups, appointment reminders, and basic qualification. We define clear call boundaries and handover paths to human staff where needed.',
  },
  {
    question: 'What is the difference between a single agent and a multi-agent system?',
    answer:
      'A single agent focuses on one primary role, such as answering WhatsApp enquiries or handling one calling workflow. A multi-agent system splits responsibilities across specialized agents, such as qualification, support, scheduling, and follow-up, coordinated through structured workflows.',
  },
  {
    question: 'Can you integrate with our existing CRM?',
    answer:
      'In most cases, yes, provided your CRM supports APIs, webhooks, or standard integration tools. During discovery and planning we verify what your current CRM exposes and confirm the exact fields to sync.',
  },
  {
    question: 'Can automation be customized?',
    answer:
      'Yes. Prompts, qualification questions, follow-up timing, CRM fields, escalation triggers, and connected apps are configured around your actual operating workflow rather than a fixed one-size-fits-all script.',
  },
  {
    question: 'How is pricing determined?',
    answer:
      'Preliminary starting prices are ₹30,000 for a WhatsApp AI Agent or a Single AI Voice Calling Agent, and an indicative range of ₹60,000–₹70,000 for a Multi-Agent Automation System. Final pricing depends on requirements, integrations, and complexity, and negotiation is available during scoping. Custom systems and websites are quoted individually.',
  },
  {
    question: 'Can a human take over a conversation?',
    answer:
      'Yes. Human handover is built into the design. When a customer asks for a person, raises a complex issue, or triggers a defined escalation rule, the automation pauses and notifies your team with the conversation context.',
  },
  {
    question: 'Do you provide maintenance and support?',
    answer:
      'Yes, maintenance and support can be provided according to the scope agreed for your project. Exact terms and responsibilities are discussed clearly before deployment.',
  },
];

export const INQUIRY_TOPICS = [
  'WhatsApp AI Agent',
  'Single AI Voice Calling Agent',
  'Multi-Agent Automation System',
  'Custom Automation Systems',
  'Website Design & Development',
  'General Discovery Call',
];
