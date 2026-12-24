import { useEffect, useState } from 'react';
import { ArrowUp, CalendarCheck, FileText, Mic, MicOff, PhoneOff, RotateCcw } from 'lucide-react';
import { GoogleCalendarMark, HubSpotMark, WhatsAppMark } from '../PlatformLogos';

/* -------------------------------------------------------------------------- */
/* 1. Interactive Source-Cited Chat Thread (adapted from Taste Skill ui/chat) */
/* -------------------------------------------------------------------------- */
export function TasteChatCard() {
  const [replyMode, setReplyMode] = useState<'initial' | 'typing' | 'booked' | 'handover'>('initial');

  const triggerReply = (mode: 'booked' | 'handover') => {
    setReplyMode('typing');
    window.setTimeout(() => setReplyMode(mode), 650);
  };

  return (
    <div className="mx-auto flex w-full max-w-[440px] flex-col overflow-hidden rounded-2xl border border-border-subtle bg-surface shadow-[0_18px_46px_-22px_rgba(18,18,17,0.22)]">
      {/* Head */}
      <div className="flex items-center gap-2.5 border-b border-border-subtle bg-canvas/80 px-4 py-3">
        <span className="flex h-7 w-7 items-center justify-center rounded-full bg-accent text-white">
          <WhatsAppMark className="h-4 w-4" />
        </span>
        <div className="leading-tight">
          <p className="text-[13.5px] font-semibold text-ink">Automation Normie Assistant</p>
          <p className="flex items-center gap-1.5 text-[11.5px] text-ink-muted">
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
            Online · Illustrative preview
          </p>
        </div>
        {replyMode !== 'initial' && (
          <button
            type="button"
            onClick={() => setReplyMode('initial')}
            aria-label="Reset conversation"
            className="ml-auto inline-flex h-8 w-8 items-center justify-center rounded-lg text-ink-muted transition-colors hover:bg-stone hover:text-ink cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" />
          </button>
        )}
      </div>

      {/* Messages */}
      <div className="flex flex-col gap-3.5 p-4 sm:p-5 text-[13px] leading-[1.5]">
        <span className="self-center text-[11.5px] text-ink-muted">Today, 9:41 AM</span>

        <div className="max-w-[85%] self-end rounded-2xl rounded-br-sm border border-border-subtle bg-stone px-3.5 py-2.5 text-ink">
          Can we automate WhatsApp leads and book discovery calls automatically?
        </div>

        <div className="flex max-w-[92%] items-start gap-2.5">
          <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-accent text-[10px] font-semibold text-white">
            AN
          </span>
          <div className="space-y-2.5">
            <p className="text-ink-secondary">
              Yes. I can answer FAQs, qualify enquiries, sync details to your CRM, and reserve{' '}
              <strong className="font-semibold text-ink">Tuesday at 3:00 PM</strong> or hand you
              over to the team.
            </p>
            <div className="flex flex-wrap gap-1.5">
              <span className="inline-flex items-center gap-1.5 rounded-md border border-border-strong bg-surface px-2 py-1 text-[11px] font-medium text-ink-muted">
                <HubSpotMark className="h-3 w-3" />
                CRM Sync
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-md border border-border-strong bg-surface px-2 py-1 text-[11px] font-medium text-ink-muted">
                <FileText className="h-3 w-3" />
                Approved FAQ
              </span>
            </div>
          </div>
        </div>

        {replyMode === 'typing' && (
          <div className="flex items-center gap-2 pl-8" aria-live="polite">
            <div className="ts-typing flex items-center gap-1 py-1">
              <i />
              <i />
              <i />
            </div>
          </div>
        )}

        {replyMode === 'booked' && (
          <>
            <div className="self-end rounded-2xl rounded-br-sm border border-border-subtle bg-stone px-3.5 py-2 text-ink">
              Book Tuesday 3:00 PM
            </div>
            <div className="flex max-w-[92%] items-start gap-2.5">
              <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-accent text-white">
                <CalendarCheck className="h-3.5 w-3.5" />
              </span>
              <p className="rounded-xl border border-accent-line bg-accent-soft px-3 py-2 text-accent">
                Reserved <strong>Tue, 3:00 PM</strong>. Confirmation queued on WhatsApp and CRM
                updated.
              </p>
            </div>
          </>
        )}

        {replyMode === 'handover' && (
          <>
            <div className="self-end rounded-2xl rounded-br-sm border border-border-subtle bg-stone px-3.5 py-2 text-ink">
              Handover to staff
            </div>
            <div className="flex max-w-[92%] items-start gap-2.5">
              <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-ink text-[10px] font-semibold text-white">
                AN
              </span>
              <p className="rounded-xl border border-border-strong bg-canvas px-3 py-2 text-ink">
                Automation paused. Full conversation summary passed directly to a team member.
              </p>
            </div>
          </>
        )}

        {replyMode === 'initial' && (
          <div className="flex flex-wrap gap-2 pt-1 pl-8">
            <button
              type="button"
              onClick={() => triggerReply('booked')}
              className="inline-flex min-h-[34px] items-center rounded-full border border-accent bg-accent-soft px-3.5 text-[12px] font-medium text-accent transition-colors hover:bg-accent hover:text-white cursor-pointer"
            >
              Book Tuesday 3:00 PM
            </button>
            <button
              type="button"
              onClick={() => triggerReply('handover')}
              className="inline-flex min-h-[34px] items-center rounded-full border border-border-strong bg-surface px-3.5 text-[12px] font-medium text-ink transition-colors hover:border-ink cursor-pointer"
            >
              Handover to staff
            </button>
          </div>
        )}
      </div>

      {/* Composer */}
      <div className="mx-3 mb-3 flex h-10 items-center gap-2 rounded-xl border border-border-strong bg-canvas px-3 pr-1.5">
        <span className="flex-1 text-[12.5px] text-ink-muted">Try the buttons above…</span>
        <span
          aria-hidden="true"
          className="flex h-7 w-7 items-center justify-center rounded-lg bg-ink text-white"
        >
          <ArrowUp className="h-3.5 w-3.5" />
        </span>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 2. Interactive Pearl Voice Orb Card (adapted from Taste Skill ui/voice)    */
/* -------------------------------------------------------------------------- */
const WAVE_HEIGHTS = [4, 8, 13, 9, 17, 11, 21, 14, 8, 18, 12, 6, 11, 19, 13, 7, 16, 10, 5, 11, 7, 4];

const CALL_CAPTIONS = [
  'Calling to confirm your consultation for Tuesday at 3:00 PM.',
  'Should I keep that time slot or connect you with our team?',
  'Slot confirmed. Sending your reminder on WhatsApp now.',
];

export function TasteVoiceOrbCard() {
  const [talking, setTalking] = useState(true);
  const [seconds, setSeconds] = useState(134);
  const [captionIdx, setCaptionIdx] = useState(0);

  useEffect(() => {
    if (!talking) return;
    const t = window.setInterval(() => setSeconds((s) => s + 1), 1000);
    const c = window.setInterval(() => setCaptionIdx((i) => (i + 1) % CALL_CAPTIONS.length), 3200);
    return () => {
      window.clearInterval(t);
      window.clearInterval(c);
    };
  }, [talking]);

  const mins = String(Math.floor(seconds / 60)).padStart(2, '0');
  const secs = String(seconds % 60).padStart(2, '0');

  return (
    <div className="mx-auto flex w-full max-w-[320px] flex-col items-center rounded-2xl border border-border-subtle bg-surface p-5 shadow-[0_20px_50px_-24px_rgba(18,18,17,0.22)]">
      <div className="flex w-full items-center justify-between">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-accent-soft px-2.5 py-1 text-[11.5px] font-medium text-accent">
          <span
            className={`h-1.5 w-1.5 rounded-full ${talking ? 'bg-accent' : 'bg-ink-muted'}`}
            aria-hidden="true"
          />
          {talking ? 'On a call' : 'Paused'}
        </span>
        <span className="text-[12.5px] font-medium tabular-nums text-ink-muted">
          {mins}:{secs}
        </span>
      </div>

      {/* Luminous swirling CSS pearl orb */}
      <div
        className={`ts-voice-orb my-6 h-[86px] w-[86px] ${talking ? '' : 'is-paused'}`}
        aria-hidden="true"
      />

      <div className="text-center">
        <p className="text-[15px] font-semibold text-ink">Appointment Assistant</p>
        <p className="text-[12.5px] text-ink-muted">Outbound reminder · Illustrative</p>
      </div>

      <p className="mt-3 min-h-[42px] px-2 text-center text-[13px] leading-[1.5] text-ink-secondary" aria-live="polite">
        “{CALL_CAPTIONS[captionIdx]}”
      </p>

      {/* Bottom control bar with live 22-bar waveform */}
      <div className="mt-5 flex w-full items-center gap-2.5 rounded-xl border border-border-subtle bg-canvas p-2">
        <button
          type="button"
          onClick={() => setTalking((prev) => !prev)}
          aria-label={talking ? 'Pause voice preview' : 'Resume voice preview'}
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-border-strong bg-surface text-ink transition-colors hover:border-ink cursor-pointer"
        >
          {talking ? <Mic className="h-4 w-4" /> : <MicOff className="h-4 w-4" />}
        </button>

        <div
          className={`ts-wave flex h-6 flex-1 items-center justify-center gap-[3px] overflow-hidden ${
            talking ? '' : 'is-paused'
          }`}
          aria-hidden="true"
        >
          {WAVE_HEIGHTS.map((h, i) => (
            <i key={i} style={{ height: `${h}px` }} />
          ))}
        </div>

        <button
          type="button"
          onClick={() => setTalking(false)}
          aria-label="Simulate handover / end call"
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-ink text-white transition-colors hover:bg-accent cursor-pointer"
        >
          <PhoneOff className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 3. Interactive Booking Calendar (adapted from Taste Skill ui/calendar)     */
/* -------------------------------------------------------------------------- */
const BOOKING_EVENTS: Record<number, { title: string; sub: string; time: string }> = {
  12: { title: 'Discovery call', sub: 'Clinic WhatsApp automation', time: '11:00 AM' },
  15: { title: 'CRM sync review', sub: 'HubSpot pipeline fields', time: '3:00 PM' },
  19: { title: 'Go-live check', sub: 'Voice handover validation', time: '2:30 PM' },
};

export function TasteBookingCalendar() {
  const [selectedDay, setSelectedDay] = useState(15);
  const days = Array.from({ length: 28 }, (_, i) => i + 1);
  const activeEvent = BOOKING_EVENTS[selectedDay] ?? {
    title: 'Open discovery slot',
    sub: 'Available for booking & WhatsApp confirmation',
    time: '3:00 PM',
  };

  return (
    <div className="mx-auto w-full max-w-[390px] rounded-2xl border border-border-subtle bg-surface p-5 shadow-[0_18px_46px_-22px_rgba(18,18,17,0.2)]">
      <div className="flex items-center justify-between gap-2 pb-4">
        <div className="flex items-center gap-2">
          <GoogleCalendarMark className="h-5 w-5" />
          <span className="text-[14px] font-semibold text-ink">
            Scheduling <span className="font-normal text-ink-muted">· Synced</span>
          </span>
        </div>
        <span className="rounded-md border border-accent-line bg-accent-soft px-2.5 py-1 text-[11.5px] font-medium tabular-nums text-accent">
          Day {selectedDay} · {activeEvent.time}
        </span>
      </div>

      <div className="grid grid-cols-7 gap-1 text-center text-[11px] font-medium text-ink-muted">
        {['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'].map((d) => (
          <span key={d} className="py-1">
            {d}
          </span>
        ))}
      </div>

      <div className="mt-1 grid grid-cols-7 gap-1">
        {days.map((day) => {
          const isSelected = day === selectedDay;
          const hasEvent = Boolean(BOOKING_EVENTS[day]);
          return (
            <button
              key={day}
              type="button"
              onClick={() => setSelectedDay(day)}
              aria-pressed={isSelected}
              className={`relative flex h-9 w-full items-center justify-center rounded-lg text-[12.5px] font-medium tabular-nums transition-colors cursor-pointer ${
                isSelected
                  ? 'bg-accent text-white'
                  : 'text-ink hover:bg-stone'
              }`}
            >
              {day}
              {hasEvent && !isSelected && (
                <span
                  aria-hidden="true"
                  className="absolute bottom-1 h-1 w-1 rounded-full bg-accent"
                />
              )}
            </button>
          );
        })}
      </div>

      <div className="mt-4 flex items-center gap-3 rounded-xl border border-border-subtle bg-canvas p-3">
        <div className="flex h-11 w-11 shrink-0 flex-col items-center justify-center rounded-lg bg-surface border border-border-subtle leading-none">
          <span className="text-[14px] font-semibold tabular-nums text-ink">{selectedDay}</span>
          <span className="mt-0.5 text-[9.5px] uppercase text-accent">Slot</span>
        </div>
        <div className="min-w-0">
          <p className="truncate text-[13px] font-semibold text-ink">{activeEvent.title}</p>
          <p className="truncate text-[12px] text-ink-secondary">{activeEvent.sub}</p>
        </div>
      </div>
    </div>
  );
}
