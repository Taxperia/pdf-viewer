import { Logo } from './Logo';

export function Footer() {
  return (
    <footer className="bg-white">
      <div className="mx-auto flex max-w-[1200px] flex-col items-center justify-between gap-5 px-6 py-8 sm:flex-row">
        <div>
          <Logo />
          <p className="mt-2 text-xs text-ink-500">Private PDF viewing in your browser.</p>
        </div>
        <div className="flex items-center gap-2 text-xs text-ink-500">
          <span className="flex h-2 w-2 rounded-full bg-emerald-500" aria-hidden="true" />
          Files stay on your device
        </div>
      </div>
    </footer>
  );
}
