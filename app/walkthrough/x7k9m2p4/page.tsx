import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "App Walkthrough | Corezilla",
  description: "Video walkthrough of the Corezilla Shopify application.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function WalkthroughPage() {
  return (
    <div className="pt-32 pb-20 md:pt-40 md:pb-32">
      <div className="mx-auto max-w-4xl px-6">
        <div className="text-center mb-12">
          <h1 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">
            App Walkthrough
          </h1>
          <p className="text-[var(--muted)] text-lg max-w-2xl mx-auto">
            A complete walkthrough of our Shopify application demonstrating key features and functionality.
          </p>
        </div>

        <div className="relative bg-[var(--card)] rounded-2xl overflow-hidden shadow-lg border border-[var(--border)]">
          <div className="aspect-video">
            <video
              controls
              playsInline
              preload="metadata"
              className="w-full h-full object-contain bg-black"
              poster=""
            >
              <source src="/walkthrough/screencast.mov" type="video/quicktime" />
              <source src="/walkthrough/screencast.mov" type="video/mp4" />
              Your browser does not support the video tag.
            </video>
          </div>
        </div>

        <div className="mt-8 p-6 bg-[var(--card)] rounded-xl border border-[var(--border)]">
          <h2 className="text-lg font-semibold mb-3">Video Details</h2>
          <ul className="space-y-2 text-[var(--muted)] text-sm">
            <li className="flex items-center gap-2">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
              </svg>
              <span>Complete app demonstration</span>
            </li>
            <li className="flex items-center gap-2">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span>Key features and workflows</span>
            </li>
            <li className="flex items-center gap-2">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span>Step-by-step installation and setup</span>
            </li>
          </ul>
        </div>

        <p className="mt-6 text-center text-xs text-[var(--muted)]">
          This page is unlisted and intended for Shopify review purposes only.
        </p>
      </div>
    </div>
  );
}
