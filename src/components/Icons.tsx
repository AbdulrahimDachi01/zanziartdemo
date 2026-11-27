interface IconProps {
  className?: string;
}

export function ArrowIcon({ className }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 40 12" aria-hidden="true" focusable="false">
      <path d="M0 6h38M32 1l6 5-6 5" fill="none" stroke="currentColor" strokeWidth="1.2" />
    </svg>
  );
}
