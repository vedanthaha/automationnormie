interface LogoProps {
  className?: string;
}

/**
 * Official-color recognizable platform marks paired with our restrained
 * warm-editorial palette so integrations feel alive and authentic.
 */
export function WhatsAppMark({ className = 'w-5 h-5' }: LogoProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="10.5" fill="#25D366" />
      <path
        d="M17.2 14.3c-.28-.14-1.66-.82-1.92-.91-.26-.1-.45-.14-.64.14-.19.28-.73.91-.9 1.1-.16.19-.33.21-.61.07-.28-.14-1.18-.44-2.25-1.39-.83-.74-1.39-1.66-1.55-1.94-.16-.28-.02-.43.12-.57.13-.13.28-.33.42-.49.14-.16.19-.28.28-.47.09-.19.05-.35-.02-.49-.07-.14-.64-1.54-.88-2.11-.23-.55-.47-.48-.64-.49h-.55c-.19 0-.49.07-.75.35-.26.28-.99.97-.99 2.36s1.01 2.74 1.15 2.93c.14.19 1.99 3.04 4.82 4.26.67.29 1.2.46 1.61.59.68.22 1.3.19 1.79.11.55-.08 1.66-.68 1.89-1.34.23-.66.23-1.22.16-1.34-.07-.12-.26-.19-.54-.33Z"
        fill="#fff"
      />
    </svg>
  );
}

export function HubSpotMark({ className = 'w-5 h-5' }: LogoProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="17" cy="6.5" r="2.2" stroke="#FF7A59" strokeWidth="1.9" />
      <circle cx="7" cy="17.5" r="2" fill="#FF7A59" />
      <circle cx="12.5" cy="13" r="4" stroke="#FF7A59" strokeWidth="2.1" />
      <path d="M15.6 8.3l-1.5 1.9M9.5 15.6l-1.2 1M12.5 5v4" stroke="#FF7A59" strokeWidth="1.9" strokeLinecap="round" />
      <circle cx="12.5" cy="4.2" r="1.3" fill="#FF7A59" />
    </svg>
  );
}

export function SalesforceMark({ className = 'w-5 h-5' }: LogoProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M9.6 6.2a4.3 4.3 0 0 1 6.7 1.2A3.6 3.6 0 0 1 21 10.9a3.7 3.7 0 0 1-3.6 3.7c-.2 0-.4 0-.6-.05a3.3 3.3 0 0 1-5.8 1.25 3.1 3.1 0 0 1-4.5-1.1 3.4 3.4 0 0 1-.8-6.7 4 4 0 0 1 3.9-1.8Z"
        fill="#00A1E0"
      />
    </svg>
  );
}

export function SlackMark({ className = 'w-5 h-5' }: LogoProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="3" y="13.2" width="6.5" height="2.6" rx="1.3" fill="#E01E5A" />
      <circle cx="8.2" cy="18.2" r="1.4" fill="#E01E5A" />
      <rect x="14.5" y="8.2" width="6.5" height="2.6" rx="1.3" fill="#2EB67D" />
      <circle cx="15.8" cy="5.8" r="1.4" fill="#2EB67D" />
      <rect x="8.2" y="3" width="2.6" height="6.5" rx="1.3" fill="#36C5F0" />
      <circle cx="5.8" cy="8.2" r="1.4" fill="#36C5F0" />
      <rect x="13.2" y="14.5" width="2.6" height="6.5" rx="1.3" fill="#ECB22E" />
      <circle cx="18.2" cy="15.8" r="1.4" fill="#ECB22E" />
    </svg>
  );
}

export function GoogleCalendarMark({ className = 'w-5 h-5' }: LogoProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="3" fill="#fff" stroke="#4285F4" strokeWidth="1.8" />
      <path d="M3 8.5h18" stroke="#4285F4" strokeWidth="1.8" />
      <rect x="3" y="3" width="18" height="5.5" rx="2.5" fill="#4285F4" />
      <text
        x="12"
        y="17.2"
        textAnchor="middle"
        fill="#1A73E8"
        fontSize="8.5"
        fontWeight="700"
        fontFamily="system-ui, sans-serif"
      >
        24
      </text>
    </svg>
  );
}

export function GoogleSheetsMark({ className = 'w-5 h-5' }: LogoProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="4" y="2.5" width="16" height="19" rx="2.2" fill="#0F9D58" />
      <rect x="7" y="9" width="10" height="8" rx="0.8" fill="none" stroke="#fff" strokeWidth="1.3" />
      <path d="M7 13h10M11.5 9v8" stroke="#fff" strokeWidth="1.3" />
    </svg>
  );
}

export function NotionMark({ className = 'w-5 h-5' }: LogoProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="3.5" y="3.5" width="17" height="17" rx="2.6" fill="#141413" />
      <path
        d="M8.5 16.5v-9h1.9l4.2 6.2V7.5H16v9h-1.8L10 10.2v6.3H8.5Z"
        fill="#fff"
      />
    </svg>
  );
}

export function AirtableMark({ className = 'w-5 h-5' }: LogoProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M12 3.5 3.5 7.2 12 11l8.5-3.8L12 3.5Z" fill="#FCB400" />
      <path d="M12.6 12v8l7.9-3.6V8.4l-7.9 3.6Z" fill="#18BFFF" />
      <path d="M11.4 12 3.5 8.4v8l7.9 3.6v-8Z" fill="#F82B60" />
    </svg>
  );
}

export function N8nMark({ className = 'w-5 h-5' }: LogoProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="5.5" cy="12" r="2.2" stroke="#EA4B71" strokeWidth="1.8" />
      <circle cx="12" cy="8.2" r="2.2" stroke="#EA4B71" strokeWidth="1.8" />
      <circle cx="12" cy="15.8" r="2.2" stroke="#EA4B71" strokeWidth="1.8" />
      <circle cx="18.5" cy="12" r="2.2" stroke="#EA4B71" strokeWidth="1.8" />
      <path d="M7.5 10.9 10 9.4M7.5 13.1l2.5 1.5M14 9.4l2.5 1.5M14 14.6l2.5-1.5" stroke="#EA4B71" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

export function ZapierMark({ className = 'w-5 h-5' }: LogoProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M12 3v18M3 12h18M5.6 5.6l12.8 12.8M18.4 5.6 5.6 18.4"
        stroke="#FF4F00"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function ZohoMark({ className = 'w-5 h-5' }: LogoProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="2.5" y="7" width="5.2" height="10" rx="1.3" fill="#E42527" transform="rotate(-10 5 12)" />
      <rect x="7.5" y="7" width="5.2" height="10" rx="1.3" fill="#089949" transform="rotate(8 10 12)" />
      <rect x="12.5" y="7" width="5.2" height="10" rx="1.3" fill="#226DB4" transform="rotate(-8 15 12)" />
      <rect x="17" y="7" width="4.5" height="10" rx="1.3" fill="#F9B21D" transform="rotate(10 19 12)" />
    </svg>
  );
}

export function WebhookMark({ className = 'w-5 h-5' }: LogoProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="6.2" r="2.6" stroke="#1B4D3E" strokeWidth="1.9" />
      <circle cx="6.8" cy="16.5" r="2.6" stroke="#1B4D3E" strokeWidth="1.9" />
      <circle cx="17.2" cy="16.5" r="2.6" stroke="#1B4D3E" strokeWidth="1.9" />
      <path d="M10.8 8.6 8 14.1M13.2 8.6l2.8 5.5M9.4 16.5h5.2" stroke="#1B4D3E" strokeWidth="1.7" strokeLinecap="round" />
    </svg>
  );
}

export const PLATFORM_LOGOS = [
  { name: 'WhatsApp Business', Mark: WhatsAppMark },
  { name: 'n8n', Mark: N8nMark },
  { name: 'HubSpot CRM', Mark: HubSpotMark },
  { name: 'Zoho CRM', Mark: ZohoMark },
  { name: 'Salesforce', Mark: SalesforceMark },
  { name: 'Google Calendar', Mark: GoogleCalendarMark },
  { name: 'Google Sheets', Mark: GoogleSheetsMark },
  { name: 'Slack', Mark: SlackMark },
  { name: 'Zapier', Mark: ZapierMark },
  { name: 'Notion', Mark: NotionMark },
  { name: 'Airtable', Mark: AirtableMark },
  { name: 'REST & Webhooks', Mark: WebhookMark },
];
