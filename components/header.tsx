import Link from "next/link";

export function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-[var(--border)] bg-[var(--background)]/80 backdrop-blur-sm">
      <div className="mx-auto max-w-5xl px-6 py-4">
        <nav className="flex items-center justify-between">
          <Link 
            href="/" 
            className="text-xl font-semibold tracking-tight hover:opacity-80 transition-opacity"
          >
            Corezilla
          </Link>
          
          <div className="flex items-center gap-6">
            <Link 
              href="/privacy" 
              className="text-sm text-[var(--muted)] hover:text-[var(--foreground)] transition-colors"
            >
              Privacy
            </Link>
            <a
              href="https://apps.shopify.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-full bg-[var(--foreground)] px-4 py-2 text-sm font-medium text-[var(--background)] transition-opacity hover:opacity-90"
            >
              Get the App
            </a>
          </div>
        </nav>
      </div>
    </header>
  );
}
