export default function Card({ children, className = '' }) {
    return (
        <div
            className={`rounded-2xl p-6 backdrop-blur-sm border ${className}`}
            style={{
                background: 'var(--surface)',
                borderColor: 'var(--text-muted)',
                borderOpacity: 0.1,
            }}
        >
            {children}
        </div>
    )
}