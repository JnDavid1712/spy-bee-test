export const UserIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <circle 
      cx="50" 
      cy="42" 
      r="13" 
      stroke="#262626" 
      strokeWidth="5" 
    />
    <path 
      d="M32 72 C32 63 40 58 50 58 C60 58 68 63 68 72" 
      stroke="#262626" 
      strokeWidth="5" 
      strokeLinecap="round" 
    />
  </svg>
);