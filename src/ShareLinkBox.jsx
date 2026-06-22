import { useState } from 'react'

export default function ShareLinkBox({ bill }) {
    const [copied, setCopied] = useState(false)
    const shareUrl = `${window.location.origin}?bill=${bill.shareUrl}`

    function handleCopy() {
        navigator.clipboard.writeText(shareUrl).then(() => {
            setCopied(true)
            setTimeout(() => setCopied(false), 2000)
        })
    }

    function shareOnWhatsApp() {
        const message = `Check out our bill "${bill.name}" on Split the Bill: ${shareUrl}`
        window.open(`https://wa.me/?text=${encodeURIComponent(message)}`, '_blank')
    }

    return (
        <div className="flex gap-3 mb-6">
            <button
                onClick={handleCopy}
                className="px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap"
                style={{ background: 'var(--accent)', color: 'var(--surface)' }}
            >
                {copied ? 'Copied!' : 'Copy bill url'}
            </button>

            <button
                onClick={shareOnWhatsApp}
                className="px-4 py-2 rounded-full text-sm font-medium"
                style={{ background: '#25D366', color: 'white' }}
            >
                Share on WhatsApp
            </button>
        </div>
    )
}