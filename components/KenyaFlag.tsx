export function KenyaFlag({ className = "w-4 h-3" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 16"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="Kenya flag"
      className={`inline-block rounded-[2px] shrink-0 ${className}`}
    >
      <rect width="24" height="4.8" fill="#111111" />
      <rect y="4.8" width="24" height="0.8" fill="#FFFFFF" />
      <rect y="5.6" width="24" height="4.8" fill="#BB0000" />
      <rect y="10.4" width="24" height="0.8" fill="#FFFFFF" />
      <rect y="11.2" width="24" height="4.8" fill="#006600" />
      <ellipse cx="12" cy="8" rx="2.1" ry="3.8" fill="#BB0000" stroke="#FFFFFF" strokeWidth="0.6" />
      <line x1="12" y1="5.2" x2="12" y2="10.8" stroke="#111111" strokeWidth="0.7" />
    </svg>
  );
}

