export function BoardIcon({ className }: { className?: string }) {
  return (
    <svg
      width="23"
      height="23"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <rect x="2" y="4" width="20" height="3" rx="1.5" fill="none" stroke="currentColor" strokeWidth="1.5" />

      <rect 
        x="4" 
        y="7" 
        width="16" 
        height="11" 
        rx="1" 
        stroke="currentColor"
        strokeWidth="1.5" 
      />
      
      <rect x="7.5" y="13" width="1.5" height="3" rx="0.5" fill="currentColor" />
      <rect x="11" y="10.5" width="1.5" height="5.5" rx="0.5" fill="currentColor" />
      <rect x="14.5" y="9" width="1.5" height="7" rx="0.5" fill="currentColor" />

      <path 
        d="M12 18V21" 
        stroke="currentColor" 
        strokeWidth="1.5" 
        strokeLinecap="round" 
      />
      
      <circle 
        cx="12" 
        cy="21.5" 
        r="1.5" 
        stroke="currentColor" 
        strokeWidth="1.5" 
        fill="white" 
      />
    </svg>
  );
}