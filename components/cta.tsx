export function CTA() {
  return (
    <section className="py-20 md:py-32 border-t border-[var(--border)]">
      <div className="mx-auto max-w-5xl px-6">
        <div className="relative overflow-hidden rounded-3xl bg-[var(--foreground)] px-8 py-16 md:px-16 md:py-20">
          {/* Content */}
          <div className="relative z-10 max-w-xl">
            <h2 className="text-2xl font-bold tracking-tight text-[var(--background)] sm:text-3xl md:text-4xl">
              Ready to simplify your store?
            </h2>
            <p className="mt-4 text-[var(--background)]/70 md:text-lg">
              Join thousands of merchants who trust Corezilla apps to run their Shopify stores.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row gap-4">
              <a
                href="https://apps.shopify.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center rounded-full bg-[var(--background)] px-6 py-3 text-base font-medium text-[var(--foreground)] transition-all hover:opacity-90"
              >
                Get Started Free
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
            </div>
          </div>
          
          {/* Background decoration */}
          <div className="pointer-events-none absolute -right-20 -top-20 h-80 w-80 rounded-full bg-[var(--background)]/5" />
          <div className="pointer-events-none absolute -bottom-32 -left-32 h-96 w-96 rounded-full bg-[var(--background)]/5" />
        </div>
      </div>
    </section>
  );
}
