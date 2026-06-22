import { useState, useEffect } from 'react'
import { useTheme } from './useTheme'
import AuroraBackground from './AuroraBackground'
import CreateBill from './CreateBill'
import BillPage from './BillPage.jsx'
import { getBill } from './api'
import Logo from './Logo'

function App() {
    const { theme, toggleTheme } = useTheme()
    const [bill, setBill] = useState(null)
    const [checkingUrl, setCheckingUrl] = useState(true)

    useEffect(() => {
        const params = new URLSearchParams(window.location.search)
        const shareUrl = params.get('bill')

        if (shareUrl) {
            getBill(shareUrl)
                .then((fetchedBill) => setBill(fetchedBill))
                .catch(() => {
                    alert('Could not find that bill. It may have been removed.')
                })
                .finally(() => setCheckingUrl(false))
        } else {
            setCheckingUrl(false)
        }
    }, [])

    return (
        <div className="min-h-screen relative">
            <AuroraBackground />

            <header className="flex justify-between items-center px-8 py-8">
                <div className="flex items-center gap-3">
                    <Logo size={32} />
                    <div>
                        <h1 className="font-[var(--font-display)] text-3xl tracking-tight" style={{ color: 'var(--text)' }}>
                            Split the bill
                        </h1>
                        <p className="text-xs mt-0.5" style={{ color: 'var(--text-muted)' }}>
                            Transparency in every shared expense
                        </p>
                    </div>
                </div>
                <button
                    onClick={toggleTheme}
                    className="px-4 py-2 rounded-full text-sm border transition-colors"
                    style={{ borderColor: 'var(--accent)', color: 'var(--text)' }}
                >
                    {theme === 'dark' ? '☀️': '🌙'}
                </button>
            </header>


            <main className="px-8 py-12">
                {checkingUrl ? (
                    <p className="text-center" style={{ color: 'var(--text-muted)' }}>Loading...</p>
                ) : !bill ? (
                    <CreateBill onBillCreated={setBill} />
                ) : (
                    <BillPage bill={bill} />
                )}
            </main>

            <footer className="mt-20 px-8 py-16" style={{ background: 'var(--surface)' }}>
                <div className="max-w-4xl mx-auto flex flex-col md:flex-row justify-between items-start gap-12">

                    <div className="w-full md:w-auto">
                        <div className="mb-5">
                            <Logo size={64} />
                        </div>
                        <p className="font-[var(--font-display)] text-2xl mb-1" style={{ color: 'var(--text)' }}>
                            Balaji Bandari
                        </p>
                    <a
                        href="mailto:balajiers19@gmail.com"
                        className="text-sm block mb-4"
                        style={{ color: 'var(--accent)' }}
                        >
                        balajiers19@gmail.com
                    </a>

                    <div className="flex gap-4 text-sm">
                        <a href="https://github.com/balajiers" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--text-muted)' }}>
                            GitHub
                        </a>
                        <a href="https://www.linkedin.com/in/balaji-bandari-3a7084320/" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--text-muted)' }}>
                            LinkedIn
                        </a>
                        <a href="https://balaji-portfolio-orcin.vercel.app/" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--text-muted)' }}>
                            Portfolio
                        </a>
                    </div>
                </div>

                <div className="text-left md:text-right">
                    <p className="font-[var(--font-display)] text-4xl mb-2" style={{ color: 'var(--text)' }}>
                        Split the bill
                    </p>
                    <p className="text-sm mb-6" style={{ color: 'var(--text-muted)' }}>
                        Transparency in every shared expense
                    </p>
                <a
                    href="https://digitalheroesco.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs inline-block px-3 py-1 rounded-full border"
                    style={{ borderColor: 'var(--text-muted)', color: 'var(--text-muted)' }}
                    >
                    Built for Digital Heroes
                </a>
        </div>

</div>
</footer>
</div>
)
}

export default App