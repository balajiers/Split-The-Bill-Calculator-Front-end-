import { useState } from 'react'
import { addExpense } from './api'
import Card from './Card'

export default function ExpensesSection({ billId, participants, expenses, onExpenseAdded }) {
    const [description, setDescription] = useState('')
    const [amount, setAmount] = useState('')
    const [paidBy, setPaidBy] = useState('')
    const [sharedWith, setSharedWith] = useState([])
    const [loading, setLoading] = useState(false)

    function toggleSharedWith(id) {
        setSharedWith((prev) =>
            prev.includes(id) ? prev.filter((p) => p !== id) : [...prev, id]
        )
    }

    async function handleSubmit(e) {
        e.preventDefault()
        if (!description.trim() || !amount || !paidBy || sharedWith.length === 0) {
            alert('Fill in description, amount, who paid, and who shares it.')
            return
        }

        setLoading(true)
        try {
            const expense = await addExpense(
                billId,
                description.trim(),
                parseFloat(amount),
                paidBy,
                sharedWith
            )
            onExpenseAdded(expense)
            setDescription('')
            setAmount('')
            setPaidBy('')
            setSharedWith([])
        } catch (err) {
            alert('Could not add expense. Try again.')
        } finally {
            setLoading(false)
        }
    }

    return (
        <Card className="mb-6">
            <h3 className="font-[var(--font-display)] text-lg mb-4" style={{ color: 'var(--text)' }}>
                Expenses
            </h3>

            <div className="space-y-2 mb-5">
                {expenses.map((exp) => (
                    <div
                        key={exp.id}
                        className="flex justify-between items-center px-3 py-2 rounded-lg"
                        style={{ background: 'var(--bg)' }}
                    >
            <span className="text-sm" style={{ color: 'var(--text)' }}>
              {exp.description}
            </span>
                        <span className="text-sm font-[var(--font-mono)]" style={{ color: 'var(--text-muted)' }}>
              ₹{exp.amount} · paid by {exp.paidBy?.name}
            </span>
                    </div>
                ))}
                {expenses.length === 0 && (
                    <p className="text-sm" style={{ color: 'var(--text-muted)' }}>
                        No expenses logged yet
                    </p>
                )}
            </div>

            <form onSubmit={handleSubmit} className="space-y-3">
                <input
                    type="text"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="What was it for? (e.g. Groceries)"
                    className="w-full px-3 py-2 rounded-lg outline-none border text-sm"
                    style={{ background: 'var(--bg)', color: 'var(--text)', borderColor: 'var(--text-muted)' }}
                />

                <input
                    type="number"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    placeholder="Amount (₹)"
                    className="w-full px-3 py-2 rounded-lg outline-none border text-sm"
                    style={{ background: 'var(--bg)', color: 'var(--text)', borderColor: 'var(--text-muted)' }}
                />

                <select
                    value={paidBy}
                    onChange={(e) => setPaidBy(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg outline-none border text-sm"
                    style={{ background: 'var(--bg)', color: 'var(--text)', borderColor: 'var(--text-muted)' }}
                >
                    <option value="">Who paid?</option>
                    {participants.map((p) => (
                        <option key={p.id} value={p.id}>{p.name}</option>
                    ))}
                </select>

                <div>
                    <p className="text-sm mb-2" style={{ color: 'var(--text-muted)' }}>
                        Split among (Click to select)
                    </p>
                    <div className="flex flex-wrap gap-2">
                        {participants.map((p) => (
                            <button
                                type="button"
                                key={p.id}
                                onClick={() => toggleSharedWith(p.id)}
                                className="px-3 py-1.5 rounded-full text-sm border-2 flex items-center gap-1.5 transition-all"
                                style={{
                                    background: sharedWith.includes(p.id) ? 'var(--accent)' : 'transparent',
                                    color: sharedWith.includes(p.id) ? 'var(--surface)' : 'var(--text-muted)',
                                    borderColor: sharedWith.includes(p.id) ? 'var(--accent)' : 'var(--text-muted)',
                                }}
                            >
                                {sharedWith.includes(p.id) && <span>✓</span>}
                                {p.name}
                            </button>
                        ))}
                    </div>
                </div>

                <button
                    type="submit"
                    disabled={loading}
                    className="w-full py-2.5 rounded-lg text-sm font-medium"
                    style={{ background: 'var(--accent)', color: 'var(--surface)', opacity: loading ? 0.6 : 1 }}
                >
                    {loading ? 'Adding...' : 'Add expense'}
                </button>
            </form>
        </Card>
    )
}