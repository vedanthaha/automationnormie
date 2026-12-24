export interface BlogSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface BlogPost {
  slug: string;
  title: string;
  metaDescription: string;
  category: string;
  readTime: string;
  excerpt: string;
  inquiryTopic: string;
  sections: BlogSection[];
}

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: 'whatsapp-ai-agent-business-guide',
    title: 'How to design a WhatsApp AI agent that actually helps customers',
    metaDescription:
      'A practical guide to planning a WhatsApp AI assistant: scoping approved answers, lead qualification fields, CRM sync, and safe human handover rules.',
    category: 'WhatsApp AI',
    readTime: '5 min read',
    excerpt:
      'What separates a reliable WhatsApp Business assistant from a brittle auto-reply bot — covering knowledge boundaries, qualification, and team handover.',
    inquiryTopic: 'WhatsApp AI Agent',
    sections: [
      {
        heading: 'Start with the conversations your team already repeats',
        paragraphs: [
          'Most businesses try to automate every possible question on day one. That creates long prompts, vague answers, and frustrated customers.',
          'A stronger starting point is the narrow set of enquiries that arrive every single day: service availability, preliminary pricing ranges, location or hours, qualification questions, and appointment requests.',
        ],
      },
      {
        heading: 'Separate approved facts from open-ended conversation',
        paragraphs: [
          'A WhatsApp AI assistant should only state facts your business has approved. Instead of letting a model guess discounts, timelines, or policies, store verified rules outside the prompt and trigger clear fallback responses whenever a request falls outside scope.',
        ],
        bullets: [
          'Approved FAQ responses for pricing ranges, hours, and service scope',
          'Structured qualification fields (requirement, timeline, preferred contact method)',
          'Explicit rule to escalate complaints, refunds, or custom negotiation to a person',
        ],
      },
      {
        heading: 'Connect replies directly to your CRM and follow-up stop rules',
        paragraphs: [
          'Answering a message inside WhatsApp is only half the workflow. Once the assistant captures qualification details, it should write a structured summary to your CRM or spreadsheet and notify the right owner.',
          'Just as important: follow-up reminders must pause the moment a customer replies or a team member steps into the chat. Nothing breaks trust faster than an automated nudge sent after a human has already answered.',
        ],
      },
    ],
  },
  {
    slug: 'single-vs-multi-agent-ai-systems',
    title: 'Single AI agent vs. multi-agent systems: which one does your workflow need?',
    metaDescription:
      'Understand when a single focused AI assistant is enough and when coordinating specialized agents across qualification, scheduling, and CRM updates makes sense.',
    category: 'Architecture',
    readTime: '4 min read',
    excerpt:
      'Not every business needs five agents on day one. Here is how to decide between a single focused assistant and a coordinated multi-agent workflow.',
    inquiryTopic: 'Multi-Agent Automation System',
    sections: [
      {
        heading: 'When a single AI agent is the right call',
        paragraphs: [
          'If your bottleneck lives inside one channel and follows one clear sequence — for example, answering incoming WhatsApp enquiries, collecting three fields, and booking a consultation — a single focused agent is faster to build, easier to test, and simpler to maintain.',
        ],
      },
      {
        heading: 'When specialized multi-agent workflows earn their complexity',
        paragraphs: [
          'A single prompt breaks down when it has to answer product questions, qualify leads, negotiate scheduling across multiple calendars, run follow-ups, and update different internal tools at the same time.',
          'Splitting those jobs into specialized steps makes every handoff inspectable and testable:',
        ],
        bullets: [
          'Enquiry agent handles initial conversation and captures intent',
          'Qualification logic validates required fields before creating a lead',
          'Scheduling workflow checks availability and sends confirmations',
          'Follow-up workflow manages conditional reminders with safety stop rules',
        ],
      },
      {
        heading: 'Choose maintainability over hype',
        paragraphs: [
          'More agents does not automatically mean better automation. The best architecture is the simplest system that handles your real edge cases reliably and lets your staff step in whenever judgment is required.',
        ],
      },
    ],
  },
  {
    slug: 'ai-voice-calling-agents-handover-design',
    title: 'Planning AI voice calling agents with clean human handover',
    metaDescription:
      'How to plan inbound and outbound AI voice calling workflows for enquiries, reminders, and qualification while keeping live staff escalation reliable.',
    category: 'Voice AI',
    readTime: '5 min read',
    excerpt:
      'Voice calls leave far less room for confusion than text. Here is how to structure call flows, confirmation checks, and transfer paths before going live.',
    inquiryTopic: 'Single AI Voice Calling Agent',
    sections: [
      {
        heading: 'Pick high-clarity call jobs first',
        paragraphs: [
          'AI voice calling works best when the goal of the call is clear and bounded: confirming an appointment slot, reminding a client about an upcoming visit, capturing basic inbound enquiry details, or following up on a form submission.',
        ],
      },
      {
        heading: 'Write short prompts and confirm key details aloud',
        paragraphs: [
          'Unlike chat, callers cannot skim a paragraph. Responses need to stay brief, direct, and easy to interrupt. Whenever the system captures a name, date, phone number, or slot preference, it should read that value back concisely before logging it.',
        ],
        bullets: [
          'Keep each turn concise so callers can respond naturally',
          'Verify dates, times, and contact details before writing to the CRM',
          'Log structured call outcomes instead of leaving staff to read raw transcripts',
        ],
      },
      {
        heading: 'Make human handover effortless',
        paragraphs: [
          'If a caller asks for a person, raises a sensitive issue, or hits an unclear edge case twice, the workflow should transfer to your team (or queue an immediate callback with context) rather than looping.',
        ],
      },
    ],
  },
  {
    slug: 'how-to-scope-business-automation-before-building',
    title: 'How to scope a business automation project before writing any workflow',
    metaDescription:
      'A straightforward five-part checklist for mapping triggers, tools, edge cases, approval rules, and ownership before automating a business process.',
    category: 'Operations',
    readTime: '4 min read',
    excerpt:
      'Most automation projects stall because the manual process was never mapped first. Use this checklist to define a clear, realistic scope.',
    inquiryTopic: 'Custom Automation System',
    sections: [
      {
        heading: '1. Map the current manual path end to end',
        paragraphs: [
          'Before picking tools or AI models, trace what happens today from the moment an enquiry arrives to the moment it is booked or closed. Write down every spreadsheet update, copied message, and internal handoff.',
        ],
      },
      {
        heading: '2. List exact systems, permissions, and data fields',
        paragraphs: [
          'Automation depends on clean connections. Identify which CRM, calendar, messaging API, or form endpoint holds the source of truth — and agree on the exact fields that should be read or written.',
        ],
        bullets: [
          'What starts the workflow (WhatsApp message, form submission, missed call)?',
          'Where should structured lead records live?',
          'Which actions are safe to run automatically vs. require staff approval?',
        ],
      },
      {
        heading: '3. Test edge cases before launch',
        paragraphs: [
          'Happy-path demos look great, but real customers send incomplete messages, change dates mid-thread, or ask unexpected questions. Testing those paths and defining handover conditions early is what makes a deployed system dependable.',
        ],
      },
    ],
  },
];
