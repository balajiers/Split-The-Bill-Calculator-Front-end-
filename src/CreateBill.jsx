import { useState } from 'react'
import { createBill } from './api'
import Card from './Card'

export default function CreateBill({ onBillCreated }) {
    const [name, setName] = useState('')
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState('')

    async function handleSubmit(e) {
        e.preventDefault()
        if (!name.trim()) return

        setLoading(true)
        setError('')
        try {
            const bill = await createBill(name.trim())
            onBillCreated(bill)
        } catch (err) {
            setError('Could not create the bill. The server might be waking up — try again in a moment.')
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="max-w-md mx-auto mt-16">
            <Card>
                <h2 className="font-[var(--font-display)] text-xl mb-1" style={{ color: 'var(--text)' }}>
                    Start a new bill
                </h2>
                <p className="text-sm mb-6" style={{ color: 'var(--text-muted)' }}>
                    Add a bill title
                </p>

                <form onSubmit={handleSubmit}>
                    <input
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="April rent and groceries"
                        className="w-full px-4 py-3 rounded-xl mb-4 outline-none border"
                        style={{
                            background: 'var(--bg)',
                            color: 'var(--text)',
                            borderColor: 'var(--text-muted)',
                        }}
                    />

                    {error && (
                        <p className="text-sm mb-4" style={{ color: 'var(--accent)' }}>
                            {error}
                        </p>
                    )}

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full py-3 rounded-xl font-medium"
                        style={{
                            background: 'var(--accent)',
                            color: 'var(--surface)',
                            opacity: loading ? 0.6 : 1,
                        }}
                    >
                        {loading ? 'Creating...' : 'Create bill'}
                    </button>
                </form>
            </Card>
        </div>
    )
}