import { useEffect, useState, type FormEvent } from 'react';
import { INQUIRY_TOPICS } from '../data/siteContent';
import { ArrowRightIcon, CheckMarkIcon } from './Icons';
import { Magnet, SplitText } from './motion/MotionPrimitives';

interface ContactSectionProps {
  selectedTopic: string;
}

interface FormState {
  name: string;
  business: string;
  email: string;
  topic: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

export function ContactSection({ selectedTopic }: ContactSectionProps) {
  const [form, setForm] = useState<FormState>({
    name: '',
    business: '',
    email: '',
    topic: selectedTopic || INQUIRY_TOPICS[0],
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success'>('idle');
  const [submittedSnapshot, setSubmittedSnapshot] = useState<FormState | null>(null);

  useEffect(() => {
    if (selectedTopic && INQUIRY_TOPICS.includes(selectedTopic)) {
      setForm((prev) => ({ ...prev, topic: selectedTopic }));
    }
  }, [selectedTopic]);

  const validate = (values: FormState): FormErrors => {
    const next: FormErrors = {};
    if (!values.name.trim()) {
      next.name = 'Please enter your name.';
    }
    if (!values.email.trim()) {
      next.email = 'Please enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (values.message.trim().length < 15) {
      next.message = 'Please share a brief description of your workflow (at least 15 characters).';
    }
    return next;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validationErrors = validate(form);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    setStatus('submitting');
    window.setTimeout(() => {
      setSubmittedSnapshot({ ...form });
      setStatus('success');
      setForm({
        name: '',
        business: '',
        email: '',
        topic: INQUIRY_TOPICS[0],
        message: '',
      });
    }, 550);
  };

  return (
    <section
      id="contact"
      className="border-t border-border-subtle bg-stone/70 py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left copy */}
          <div className="lg:col-span-5">
            <SplitText
              as="h2"
              text="Let's build a smarter way to run your business."
              triggerOnScroll
              className="font-display text-[clamp(2.1rem,3.9vw,3.35rem)] font-medium leading-[1.06] tracking-[-0.035em] text-ink"
            />
            <p className="mt-5 text-[16.5px] leading-[1.65] text-ink-secondary">
              Tell us how your business works today. We'll help identify what can be automated,
              what tools should connect, and where human handover makes the most sense.
            </p>

            <div className="mt-8 space-y-4 border-t border-border-strong pt-6 text-[14px] text-ink-secondary">
              <div className="flex items-start gap-3">
                <CheckMarkIcon className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                <span>Clear discussion of scope and preliminary pricing</span>
              </div>
              <div className="flex items-start gap-3">
                <CheckMarkIcon className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                <span>Review of your current CRM, WhatsApp, or calling workflow</span>
              </div>
              <div className="flex items-start gap-3">
                <CheckMarkIcon className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                <span>Honest assessment of what should stay manual</span>
              </div>
            </div>

            <div className="mt-8 rounded-xl border border-border-subtle bg-canvas/90 p-4 text-[13px] leading-[1.55] text-ink-muted">
              Direct contact channels (email, WhatsApp, and social links) are not published yet.
              Connect this form to your preferred backend or email endpoint before launch.
            </div>
          </div>

          {/* Right form card */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-border-subtle bg-surface p-6 sm:p-8 lg:p-10">
              {status === 'success' && submittedSnapshot ? (
                <div role="status" aria-live="polite" className="py-6">
                  <div className="flex h-11 w-11 items-center justify-center rounded-full bg-accent-soft text-accent">
                    <CheckMarkIcon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-5 font-display text-[24px] font-medium text-ink">
                    Enquiry recorded in preview mode
                  </h3>
                  <p className="mt-2.5 text-[15px] leading-[1.6] text-ink-secondary">
                    Thank you, <strong className="font-medium text-ink">{submittedSnapshot.name}</strong>. Your
                    project enquiry for <strong className="font-medium text-ink">{submittedSnapshot.topic}</strong> has
                    been validated successfully.
                  </p>
                  <p className="mt-3 rounded-lg border border-border-subtle bg-canvas p-3.5 text-[13px] text-ink-muted">
                    No external email was sent because a live backend endpoint is not connected yet.
                    Connect your API or form handler in <code>ContactSection.tsx</code> to receive
                    submissions.
                  </p>
                  <button
                    type="button"
                    onClick={() => setStatus('idle')}
                    className="mt-6 inline-flex min-h-[46px] items-center justify-center rounded-lg border border-ink px-5 text-[14px] font-medium text-ink transition-colors hover:bg-ink hover:text-surface cursor-pointer"
                  >
                    Send Another Enquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="enquiry-name"
                        className="mb-1.5 block text-[13.5px] font-medium text-ink"
                      >
                        Full Name <span className="text-accent">*</span>
                      </label>
                      <input
                        id="enquiry-name"
                        type="text"
                        autoComplete="name"
                        value={form.name}
                        onChange={(e) => {
                          setForm((prev) => ({ ...prev, name: e.target.value }));
                          if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                        }}
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={errors.name ? 'error-name' : undefined}
                        placeholder="Your name"
                        className={`min-h-[46px] w-full rounded-lg border bg-canvas/55 px-3.5 text-base sm:text-[15px] text-ink placeholder:text-ink-muted/70 transition-colors focus:bg-surface ${
                          errors.name ? 'border-red-700' : 'border-border-strong'
                        }`}
                      />
                      {errors.name && (
                        <p id="error-name" className="mt-1.5 text-[12.5px] text-red-700">
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="enquiry-business"
                        className="mb-1.5 block text-[13.5px] font-medium text-ink"
                      >
                        Business or Organization
                      </label>
                      <input
                        id="enquiry-business"
                        type="text"
                        autoComplete="organization"
                        value={form.business}
                        onChange={(e) =>
                          setForm((prev) => ({ ...prev, business: e.target.value }))
                        }
                        placeholder="Company name (optional)"
                        className="min-h-[46px] w-full rounded-lg border border-border-strong bg-canvas/55 px-3.5 text-base sm:text-[15px] text-ink placeholder:text-ink-muted/70 transition-colors focus:bg-surface"
                      />
                    </div>
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="enquiry-email"
                        className="mb-1.5 block text-[13.5px] font-medium text-ink"
                      >
                        Work Email <span className="text-accent">*</span>
                      </label>
                      <input
                        id="enquiry-email"
                        type="email"
                        autoComplete="email"
                        value={form.email}
                        onChange={(e) => {
                          setForm((prev) => ({ ...prev, email: e.target.value }));
                          if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                        }}
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={errors.email ? 'error-email' : undefined}
                        placeholder="you@company.com"
                        className={`min-h-[46px] w-full rounded-lg border bg-canvas/55 px-3.5 text-base sm:text-[15px] text-ink placeholder:text-ink-muted/70 transition-colors focus:bg-surface ${
                          errors.email ? 'border-red-700' : 'border-border-strong'
                        }`}
                      />
                      {errors.email && (
                        <p id="error-email" className="mt-1.5 text-[12.5px] text-red-700">
                          {errors.email}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="enquiry-topic"
                        className="mb-1.5 block text-[13.5px] font-medium text-ink"
                      >
                        What are you interested in?
                      </label>
                      <select
                        id="enquiry-topic"
                        value={form.topic}
                        onChange={(e) =>
                          setForm((prev) => ({ ...prev, topic: e.target.value }))
                        }
                        className="min-h-[46px] w-full rounded-lg border border-border-strong bg-canvas/55 px-3.5 text-base sm:text-[15px] text-ink transition-colors focus:bg-surface"
                      >
                        {INQUIRY_TOPICS.map((topic) => (
                          <option key={topic} value={topic}>
                            {topic}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="enquiry-message"
                      className="mb-1.5 block text-[13.5px] font-medium text-ink"
                    >
                      How does your workflow run today? <span className="text-accent">*</span>
                    </label>
                    <textarea
                      id="enquiry-message"
                      rows={4}
                      value={form.message}
                      onChange={(e) => {
                        setForm((prev) => ({ ...prev, message: e.target.value }));
                        if (errors.message)
                          setErrors((prev) => ({ ...prev, message: undefined }));
                      }}
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={errors.message ? 'error-message' : undefined}
                      placeholder="Briefly describe the enquiries, calls, tools, or repetitive tasks you want to improve."
                      className={`w-full resize-y rounded-lg border bg-canvas/55 p-3.5 text-base sm:text-[15px] text-ink placeholder:text-ink-muted/70 transition-colors focus:bg-surface ${
                        errors.message ? 'border-red-700' : 'border-border-strong'
                      }`}
                    />
                    {errors.message && (
                      <p id="error-message" className="mt-1.5 text-[12.5px] text-red-700">
                        {errors.message}
                      </p>
                    )}
                  </div>

                  <div className="pt-2">
                    <Magnet strength={0.14} className="w-full sm:w-auto">
                      <button
                        type="submit"
                        disabled={status === 'submitting'}
                        className="inline-flex min-h-[50px] w-full items-center justify-center gap-2 rounded-lg bg-ink px-7 text-[15px] font-medium text-surface transition-colors hover:bg-accent disabled:opacity-60 cursor-pointer sm:w-auto"
                      >
                        <span>
                          {status === 'submitting' ? 'Submitting...' : 'Discuss Your Project'}
                        </span>
                        <ArrowRightIcon className="h-4 w-4" />
                      </button>
                    </Magnet>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
