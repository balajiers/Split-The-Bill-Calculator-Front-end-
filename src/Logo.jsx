export default function Logo({ size = 28 }) {
    return (
        <svg width={size} height={size} viewBox="0 0 32 32" fill="none">
            <path
                d="M6 4C6 3.44772 6.44772 3 7 3H25C25.5523 3 26 3.44772 26 4V27L23 25L20 27L17 25L14 27L11 25L8 27L6 25V4Z"
                fill="var(--accent)"
            />
            <line x1="10" y1="9" x2="22" y2="9" stroke="var(--surface)" strokeWidth="1.6" strokeLinecap="round" />
            <line x1="10" y1="13.5" x2="22" y2="13.5" stroke="var(--surface)" strokeWidth="1.6" strokeLinecap="round" />
            <line x1="10" y1="18" x2="17" y2="18" stroke="var(--surface)" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
    )
}