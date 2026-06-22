import { useState, useEffect } from 'react'
import { QRCodeSVG } from 'qrcode.react'
import { getSettlement } from './api'
import Card from './Card'

export default function SettlementSection({ billId, refreshKey }) {
    const [settlements, setSettlements] = useState([])
    const [loading, setLoading] = useState(false)
    const [hasLoaded, setHasLoaded] = useState(false)

    async function loadSettlement() {
        setLoading(true)
        try {
            const data = await getSettlement(billId)
            setSettlements(data)
            setHasLoaded(true)
        } catch (err) {
            alert('Could not calculate settlement. Try again.')
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        if (hasLoaded) {
            loadSettlement()
        }
    }, [refreshKey])

    return (
        <Card>
            <div className="flex justify-between items-center mb-4">
                <h3 className="font-[var(--font-display)] text-lg" style={{ color: 'var(--text)' }}>
                    Who pays whom
                </h3>
                <button
                    onClick={loadSettlement}
                    disabled={loading}
                    className="text-sm px-3 py-1.5 rounded-lg border"
                    style={{ borderColor: 'var(--accent)', color: 'var(--accent)' }}
                >
                    {loading ? 'Calculating...' : hasLoaded ? 'Refresh' : 'Calculate'}
                </button>
            </div>

            {!hasLoaded && !loading && (
                <p className="text-sm" style={{ color: 'var(--text-muted)' }}>
                    Click "Calculate" once all expenses are logged.
                </p>
            )}

            {hasLoaded && settlements.length === 0 && (
                <p className="text-sm" style={{ color: 'var(--text-muted)' }}>
                    Everyone's settled up. Nothing owed.
                </p>
            )}

            <div className="space-y-4">
                {settlements.map((s, i) => (
                    <div
                        key={i}
                        className="flex items-center justify-between gap-4 p-4 rounded-xl"
                        style={{
                            background: 'var(--bg)',
                            borderLeft: '3px dashed var(--accent)',
                        }}
                    >
                        <div>
                            <p className="text-sm" style={{ color: 'var(--text-muted)' }}>
                                {s.fromName} owes
                            </p>
                            <p className="text-lg font-[var(--font-display)]" style={{ color: 'var(--text)' }}>
                                {s.toName}
                            </p>
                            <p className="text-2xl font-[var(--font-mono)] mt-1" style={{ color: 'var(--accent)' }}>
                                ₹{s.amount}
                            </p>
                        </div>

                        {s.upiLink ? (
                            <div className="flex flex-col items-center gap-1">
                                <div className="p-2 rounded-lg" style={{ background: 'white' }}>
                                    <QRCodeSVG value={s.upiLink} size={88} />
                                </div>
                                <span className="text-xs" style={{ color: 'var(--text-muted)' }}>
                  Scan to pay
                </span>
                            </div>
                        ) : (
                            <span className="text-xs text-center max-w-[88px]" style={{ color: 'var(--text-muted)' }}>
                No UPI ID on file
              </span>
                        )}
                    </div>
                ))}
            </div>
        </Card>
    )
}