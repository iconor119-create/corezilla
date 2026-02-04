export function Hero() {
  return (
    <section className="relative pt-32 pb-20 md:pt-40 md:pb-32">
      <div className="mx-auto max-w-5xl px-6">
        <div className="max-w-3xl">
          {/* Badge */}
          <div className="mb-6">
            <span className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--card)] px-3 py-1 text-xs font-medium text-[var(--muted)]">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
              Built for Shopify
            </span>
          </div>
          
          {/* Headline */}
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl">
            Run your store,{" "}
            <span className="text-[var(--muted)]">not your tech stack.</span>
          </h1>
          
          {/* Subheadline */}
          <p className="mt-6 text-lg text-[var(--muted-foreground)] md:text-xl max-w-2xl leading-relaxed">
            Corezilla apps help Shopify merchants save time, increase sales, and focus on what matters — building their business.
          </p>
          
          {/* CTAs */}
          <div className="mt-10 flex flex-col sm:flex-row gap-4">
            <a
              href="https://apps.shopify.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-full bg-[var(--foreground)] px-6 py-3 text-base font-medium text-[var(--background)] transition-all hover:opacity-90 hover:scale-[1.02]"
            >
              View on Shopify App Store
              <svg
                className="ml-2 h-4 w-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M14 5l7 7m0 0l-7 7m7-7H3"
                />
              </svg>
            </a>
            <a
              href="mailto:support@corezilla.com"
              className="inline-flex items-center justify-center rounded-full border border-[var(--border)] bg-[var(--card)] px-6 py-3 text-base font-medium text-[var(--foreground)] transition-all hover:bg-[var(--border)]"
            >
              Get in Touch
            </a>
          </div>
        </div>
      </div>
      
      {/* Background gradient */}
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute -top-1/2 right-0 h-[800px] w-[800px] rounded-full bg-gradient-to-br from-[var(--accent)]/5 to-transparent blur-3xl" />
      </div>
    </section>
  );
}
