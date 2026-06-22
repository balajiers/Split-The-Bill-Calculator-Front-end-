import { useState } from 'react'
import { addParticipant } from './api'
import Card from './Card'

export default function ParticipantsSection({ billId, participants, onParticipantAdded }) {
    const [name, setName] = useState('')
    const [upiId, setUpiId] = useState('')
    const [loading, setLoading] = useState(false)

    async function handleSubmit(e) {
        e.preventDefault()
        if (!name.trim()) return

        setLoading(true)
        try {
            const participant = await addParticipant(billId, name.trim(), upiId.trim() || null)
            onParticipantAdded(participant)
            setName('')
            setUpiId('')
        } catch (err) {
            alert('Could not add participant. Try again.')
        } finally {
            setLoading(false)
        }
    }

    return (
        <Card className="mb-6">
            <h3 className="font-[var(--font-display)] text-lg mb-4" style={{ color: 'var(--text)' }}>
                Members
            </h3>

            <div className="flex flex-wrap gap-2 mb-4">
                {participants.map((p) => (
                    <span
                        key={p.id}
                        className="px-3 py-1.5 rounded-full text-sm"
                        style={{ background: 'var(--bg)', color: 'var(--text)' }}
                    >
            {p.name}
          </span>
                ))}
                {participants.length === 0 && (
                    <p className="text-sm" style={{ color: 'var(--text-muted)' }}>
                        No one added yet
                    </p>
                )}
            </div>

            <form onSubmit={handleSubmit} className="flex gap-2 flex-wrap">
                <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Name"
                    className="flex-1 min-w-[120px] px-3 py-2 rounded-lg outline-none border text-sm"
                    style={{ background: 'var(--bg)', color: 'var(--text)', borderColor: 'var(--text-muted)' }}
                />
                <input
                    type="text"
                    value={upiId}
                    onChange={(e) => setUpiId(e.target.value)}
                    placeholder="UPI ID (optional)"
                    className="flex-1 min-w-[140px] px-3 py-2 rounded-lg outline-none border text-sm"
                    style={{ background: 'var(--bg)', color: 'var(--text)', borderColor: 'var(--text-muted)' }}
                />
                <button
                    type="submit"
                    disabled={loading}
                    className="px-4 py-2 rounded-lg text-sm font-medium"
                    style={{ background: 'var(--accent)', color: 'var(--surface)', opacity: loading ? 0.6 : 1 }}
                >
                    Add
                </button>
            </form>
        </Card>
    )
}