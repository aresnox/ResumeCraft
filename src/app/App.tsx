import { FileText } from 'lucide-react';

/**
 * Phase 0 application entry shell verifying React, TypeScript, Tailwind CSS, and Lucide setup.
 */
export function App() {
  return (
    <main className="min-h-screen bg-[var(--color-surface-muted)] text-[var(--color-text)] flex items-center justify-center p-6">
      <section className="w-full max-w-lg rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-8 shadow-sm">
        <div className="flex items-center gap-3 mb-4">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[var(--color-aubergine)] text-white">
            <FileText className="h-5 w-5" aria-hidden="true" />
          </div>
          <div>
            <h1 className="text-xl font-semibold tracking-tight">ResumeCraft</h1>
            <p className="text-sm text-[var(--color-text-muted)]">
              Phase 0 workspace scaffold ready
            </p>
          </div>
        </div>
        <p className="text-sm leading-6 text-[var(--color-text-muted)]">
          Vite, React, TypeScript, Tailwind CSS, and approved runtime dependencies are configured.
          Next step: Phase 1 Supabase schema and Row Level Security setup.
        </p>
      </section>
    </main>
  );
}
