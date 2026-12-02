interface LogoProps {
  className?: string;
}

export function Logo({ className = '' }: LogoProps) {
  return (
    <span className={`flex items-center gap-2 ${className}`}>
      <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-coral-500 shadow-soft">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M7 3h7l5 5v12a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1z"
            fill="white"
            fillOpacity="0.2"
          />
          <path d="M14 3l5 5h-4a1 1 0 0 1-1-1V3z" fill="white" fillOpacity="0.4" />
          <path
            d="M9 13h7M9 16h4"
            stroke="white"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
      </span>
      <span className="text-lg font-bold tracking-tight text-ink-900" translate="no">
        Docflow
      </span>
    </span>
  );
}
