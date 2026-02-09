export function CalendarIcon({ className }: { className?: string }) {
  return (
    <svg 
      width="20" 
      height="20" 
      viewBox="0 0 24 24" 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <rect 
        x="3.5" 
        y="5" 
        width="17" 
        height="15.5" 
        rx="2" 
        stroke="currentColor" 
        strokeWidth="1.8"
      />
      
      <path 
        d="M3.5 10H20.5" 
        stroke="currentColor" 
        strokeWidth="1.8"
        strokeLinecap="round" 
      />
      
      <path 
        d="M8 3.5V6.5" 
        stroke="currentColor" 
        strokeWidth="1.8"
        strokeLinecap="round" 
      />
      <path 
        d="M16 3.5V6.5" 
        stroke="currentColor" 
        strokeWidth="1.8" 
        strokeLinecap="round" 
      />

      <circle cx="8" cy="14" r="1" fill="currentColor" />
      <circle cx="12" cy="14" r="1" fill="currentColor" />
      <circle cx="16" cy="14" r="1" fill="currentColor" />
      <circle cx="8" cy="17" r="1" fill="currentColor" />
      <circle cx="12" cy="17" r="1" fill="currentColor" />
    </svg>
  );
}