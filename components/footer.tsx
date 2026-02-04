import Link from "next/link";

export function Footer() {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="border-t border-[var(--border)] bg-[var(--background)]">
      <div className="mx-auto max-w-5xl px-6 py-12">
        <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
          <div className="space-y-4">
            <Link 
              href="/" 
              className="text-lg font-semibold tracking-tight"
            >
              Corezilla
            </Link>
            <p className="text-sm text-[var(--muted)]">
              Powerful tools for Shopify merchants.
            </p>
          </div>
          
          <div className="flex flex-wrap gap-x-8 gap-y-4 text-sm">
            <Link 
              href="/privacy" 
              className="text-[var(--muted)] hover:text-[var(--foreground)] transition-colors"
            >
              Privacy Policy
            </Link>
            <a 
              href="mailto:support@corezilla.com" 
              className="text-[var(--muted)] hover:text-[var(--foreground)] transition-colors"
            >
              Contact
            </a>
            <a
              href="https://apps.shopify.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[var(--muted)] hover:text-[var(--foreground)] transition-colors"
            >
              Shopify App Store
            </a>
          </div>
        </div>
        
        <div className="mt-12 pt-8 border-t border-[var(--border)]">
          <p className="text-xs text-[var(--muted)]">
            © {currentYear} Corezilla. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
