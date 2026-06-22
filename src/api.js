const BASE_URL = 'https://split-the-bill-calculator.onrender.com/api'

export async function createBill(name) {
    const res = await fetch(`${BASE_URL}/bills`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name }),
    })
    if (!res.ok) throw new Error('Failed to create bill')
    return res.json()
}

export async function getBill(shareUrl) {
    const res = await fetch(`${BASE_URL}/bills/${shareUrl}`)
    if (!res.ok) throw new Error('Bill not found')
    return res.json()
}

export async function addParticipant(billId, name, upiId) {
    const res = await fetch(`${BASE_URL}/bills/${billId}/participants`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, upiId }),
    })
    if (!res.ok) throw new Error('Failed to add participant')
    return res.json()
}

export async function getParticipants(billId) {
    const res = await fetch(`${BASE_URL}/bills/${billId}/participants`)
    if (!res.ok) throw new Error('Failed to fetch participants')
    return res.json()
}

export async function addExpense(billId, description, amount, paidByParticipantId, sharedWithParticipantIds) {
    const res = await fetch(`${BASE_URL}/bills/${billId}/expenses`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ description, amount, paidByParticipantId, sharedWithParticipantIds }),
    })
    if (!res.ok) throw new Error('Failed to add expense')
    return res.json()
}

export async function getExpenses(billId) {
    const res = await fetch(`${BASE_URL}/bills/${billId}/expenses`)
    if (!res.ok) throw new Error('Failed to fetch expenses')
    return res.json()
}

export async function getSettlement(billId) {
    const res = await fetch(`${BASE_URL}/bills/${billId}/settlement`)
    if (!res.ok) throw new Error('Failed to fetch settlement')
    return res.json()
}