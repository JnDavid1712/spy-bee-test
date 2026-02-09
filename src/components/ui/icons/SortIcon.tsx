
export function SortIcon({ className } : { className?: string }) {
    return (
        <svg className={className} width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <line x1="4" y1="6" x2="13" y2="6"></line>
            <line x1="4" y1="12" x2="10" y2="12"></line>
            <line x1="4" y1="18" x2="10" y2="18"></line>
            <polyline points="14 15 17 18 20 15"></polyline>
            <line x1="17" y1="9" x2="17" y2="18"></line>
        </svg>
    )
}
