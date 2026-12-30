export function Lotus({ className = "w-8 h-8" }: { className?: string }) {
  const petals = [
    "M32 6C36.8 14.5 39 23.2 32 34C25 23.2 27.2 14.5 32 6Z",
    "M32 34C23.5 29.5 18 22.8 16 14C24.2 16.4 29.3 23.2 32 34Z",
    "M32 34C40.5 29.5 46 22.8 48 14C39.8 16.4 34.7 23.2 32 34Z",
    "M32 34C21.5 34.5 12.2 30.8 7 23C16.2 22.4 24.4 26.2 32 34Z",
    "M32 34C42.5 34.5 51.8 30.8 57 23C47.8 22.4 39.6 26.2 32 34Z",
  ];
  return (
    <svg viewBox="0 0 64 48" fill="none" aria-hidden="true" className={className}>
      {petals.map((d) => (
        <path key={d} d={d} stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
      ))}
      <path d="M14 40C20 38.2 26 37.5 32 37.5C38 37.5 44 38.2 50 40" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}
