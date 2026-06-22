import { useState, useEffect } from 'react'
import { getBill } from './api'
import ParticipantsSection from './ParticipantsSection'
import ExpensesSection from './ExpensesSection'
import SettlementSection from './SettlementSection'
import ShareLinkBox from './ShareLinkBox'

export default function BillPage({ bill }) {
    const [participants, setParticipants] = useState(bill.participants || [])
    const [expenses, setExpenses] = useState(bill.expenses || [])
    const [refreshKey, setRefreshKey] = useState(0)

    function shareOnWhatsApp(bill) {
        const url = `${window.location.origin}?bill=${bill.shareUrl}`
        const message = `Check out our bill "${bill.name}" on Split the Bill: ${url}`
        window.open(`https://wa.me/?text=${encodeURIComponent(message)}`, '_blank')
    }

    function handleParticipantAdded(participant) {
        setParticipants((prev) => [...prev, participant])
    }

    function handleExpenseAdded(expense) {
        setExpenses((prev) => [...prev, expense])
        setRefreshKey((prev) => prev + 1)
    }


    return (
        <div className="max-w-2xl mx-auto">

            <div className="flex items-center justify-between mb-6">
                <h2 className="font-[var(--font-display)] text-3xl mb-6" style={{ color: 'var(--text)' }}>
                    {bill.name}
                </h2>

                <ShareLinkBox bill={bill} />

                {/*<button*/}
                {/*    onClick={() => shareOnWhatsApp(bill)}*/}
                {/*    className="px-4 py-2 rounded-full text-sm font-medium flex items-center gap-2"*/}
                {/*    style={{ background: '#25D366', color: 'white' }}*/}
                {/*>*/}
                {/*    Share on WhatsApp*/}
                {/*</button>*/}
            </div>

            <ParticipantsSection
                billId={bill.id}
                participants={participants}
                onParticipantAdded={handleParticipantAdded}
            />
            <ExpensesSection
                billId={bill.id}
                participants={participants}
                expenses={expenses}
                onExpenseAdded={handleExpenseAdded}
            />
            <SettlementSection billId={bill.id} refreshKey={refreshKey} />
        </div>
    )
}