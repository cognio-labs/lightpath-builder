/** Small golden lotus used as a heading ornament. */
export function Lotus({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 32 24" width="30" height="22" aria-hidden="true" focusable="false">
      <g fill="#e8a020" stroke="#b86e0e" strokeWidth="0.6" strokeLinejoin="round">
        <path d="M12 21C5 22 1 18 1 13c5 0 9 3 11 8Z" />
        <path d="M20 21c7 1 11-3 11-8-5 0-9 3-11 8Z" />
        <path d="M14 21C8 20 5 14 6 8c5 2 8 7 8 13Z" fill="#f2b232" />
        <path d="M18 21c6-1 9-7 8-13-5 2-8 7-8 13Z" fill="#f2b232" />
        <path d="M16 2c-4 5-4 13 0 19 4-6 4-14 0-19Z" fill="#f7c64a" />
      </g>
    </svg>
  );
}
