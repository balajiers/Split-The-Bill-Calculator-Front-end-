export default function AuroraBackground() {
    return (
        <div className="fixed inset-0 -z-10 overflow-hidden">
            <div
                className="absolute -top-40 -left-40 w-[600px] h-[600px] rounded-full blur-3xl opacity-30"
                style={{ background: 'var(--accent)' }}
            />
            <div
                className="absolute top-1/3 -right-32 w-[500px] h-[500px] rounded-full blur-3xl opacity-20"
                style={{ background: 'var(--accent)' }}
            />
            <div
                className="absolute -bottom-32 left-1/4 w-[450px] h-[450px] rounded-full blur-3xl opacity-15"
                style={{ background: 'var(--accent)' }}
            />
        </div>
    )
}