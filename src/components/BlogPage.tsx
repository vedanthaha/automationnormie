import { ArrowLeft, ArrowRight, BookOpen } from 'lucide-react';
import { BLOG_POSTS, type BlogPost } from '@/data/blogPosts';

interface BlogPageProps {
  slug?: string;
  onNavigate: (href: string, topic?: string) => void;
}

export function BlogPage({ slug, onNavigate }: BlogPageProps) {
  const activePost: BlogPost | undefined = slug
    ? BLOG_POSTS.find((post) => post.slug === slug)
    : undefined;

  if (activePost) {
    const otherPosts = BLOG_POSTS.filter((p) => p.slug !== activePost.slug);

    return (
      <article className="min-h-screen bg-canvas pt-[124px] pb-20 sm:pt-[136px] sm:pb-24">
        <div className="mx-auto max-w-[820px] px-5 sm:px-8">
          <a
            href="/blog"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/blog');
            }}
            className="inline-flex min-h-[40px] items-center gap-2 text-[14px] font-medium text-ink-secondary transition-colors hover:text-ink"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to all guides</span>
          </a>

          <div className="mt-8 flex flex-wrap items-center gap-3 text-[13px] text-ink-muted">
            <span className="rounded-full border border-border-subtle bg-stone/70 px-3 py-1 font-medium text-ink-secondary">
              {activePost.category}
            </span>
            <span>{activePost.readTime}</span>
          </div>

          <h1 className="mt-5 font-display text-[clamp(2rem,4vw,3.15rem)] font-semibold leading-[1.08] tracking-[-0.03em] text-ink">
            {activePost.title}
          </h1>

          <p className="mt-5 text-[18px] leading-[1.6] text-ink-secondary">
            {activePost.excerpt}
          </p>

          <div className="mt-10 border-t border-border-subtle pt-10 space-y-10">
            {activePost.sections.map((section) => (
              <section key={section.heading}>
                <h2 className="font-display text-[clamp(1.35rem,2.3vw,1.75rem)] font-semibold leading-[1.2] tracking-[-0.02em] text-ink">
                  {section.heading}
                </h2>
                <div className="mt-4 space-y-4 text-[16.5px] leading-[1.72] text-ink-secondary">
                  {section.paragraphs.map((para, idx) => (
                    <p key={idx}>{para}</p>
                  ))}
                </div>
                {section.bullets && (
                  <ul className="mt-5 space-y-2.5 rounded-2xl border border-border-subtle bg-surface p-6 text-[15.5px] leading-[1.6] text-ink">
                    {section.bullets.map((bullet) => (
                      <li key={bullet} className="flex items-start gap-3">
                        <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
          </div>

          {/* Inline consultation CTA */}
          <div className="mt-14 flex flex-col justify-between gap-6 rounded-2xl bg-[#101010] p-7 text-surface sm:flex-row sm:items-center sm:p-9">
            <div>
              <h3 className="font-display text-[22px] font-semibold leading-[1.2] text-surface">
                Planning something similar?
              </h3>
              <p className="mt-2 text-[14.5px] text-surface/72">
                Share how your workflow runs today and we&apos;ll outline a practical scope.
              </p>
            </div>
            <a
              href="/#contact"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/#contact', activePost.inquiryTopic);
              }}
              className="inline-flex min-h-[46px] shrink-0 items-center justify-center gap-2 rounded-full bg-surface px-6 text-[14.5px] font-medium text-ink transition-colors hover:bg-stone"
            >
              <span>Discuss Your Project</span>
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>

          {/* More guides */}
          <div className="mt-16 border-t border-border-subtle pt-12">
            <h2 className="font-display text-[20px] font-semibold text-ink">More guides</h2>
            <div className="mt-6 grid gap-5 sm:grid-cols-2">
              {otherPosts.slice(0, 2).map((post) => (
                <a
                  key={post.slug}
                  href={`/blog/${post.slug}`}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(`/blog/${post.slug}`);
                  }}
                  className="group flex flex-col justify-between rounded-2xl border border-border-subtle bg-surface p-6 transition-colors hover:border-border-strong"
                >
                  <div>
                    <span className="text-[12.5px] font-medium text-ink-muted">
                      {post.category} · {post.readTime}
                    </span>
                    <h3 className="mt-2.5 font-display text-[18px] font-semibold leading-[1.25] text-ink transition-colors group-hover:text-accent">
                      {post.title}
                    </h3>
                  </div>
                  <span className="mt-5 inline-flex items-center gap-1.5 text-[13.5px] font-medium text-ink">
                    <span>Read guide</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </article>
    );
  }

  // Blog index view (/blog)
  return (
    <section className="min-h-screen bg-canvas pt-[124px] pb-20 sm:pt-[136px] sm:pb-24">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8 lg:px-10">
        <div className="max-w-[700px]">
          <h1 className="font-display text-[clamp(2.25rem,4.4vw,3.65rem)] font-semibold leading-[1.06] tracking-[-0.03em] text-ink">
            Practical guides on business automation.
          </h1>
          <p className="mt-4 text-[17px] leading-[1.6] text-ink-secondary">
            Straightforward notes on planning WhatsApp AI assistants, voice calling workflows,
            multi-agent systems, and CRM integrations without the hype.
          </p>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-2">
          {BLOG_POSTS.map((post) => (
            <a
              key={post.slug}
              href={`/blog/${post.slug}`}
              onClick={(e) => {
                e.preventDefault();
                onNavigate(`/blog/${post.slug}`);
              }}
              className="group flex h-full flex-col justify-between rounded-2xl border border-border-subtle bg-surface p-7 transition-colors hover:border-border-strong sm:p-8"
            >
              <div>
                <div className="flex items-center justify-between gap-3">
                  <span className="inline-flex items-center rounded-full border border-border-subtle bg-stone/70 px-3 py-1 text-[12px] font-medium text-ink-secondary">
                    {post.category}
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-[12.5px] text-ink-muted">
                    <BookOpen className="h-3.5 w-3.5" />
                    {post.readTime}
                  </span>
                </div>

                <h2 className="mt-5 font-display text-[clamp(1.3rem,2vw,1.65rem)] font-semibold leading-[1.2] tracking-[-0.02em] text-ink transition-colors group-hover:text-accent">
                  {post.title}
                </h2>

                <p className="mt-3 text-[15.5px] leading-[1.6] text-ink-secondary">
                  {post.excerpt}
                </p>
              </div>

              <span className="mt-7 inline-flex items-center gap-2 text-[14px] font-medium text-ink">
                <span>Read guide</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
