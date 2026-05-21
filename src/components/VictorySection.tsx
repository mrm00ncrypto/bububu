import { useAccount } from 'wagmi'
import { useState } from 'react'
import VitalikAvatar from './avatars/VitalikAvatar'

type Status = 'idle' | 'sending' | 'success' | 'error'

export default function VictorySection() {
  const { address } = useAccount()
  const [status, setStatus] = useState<Status>('idle')
  const [errorMsg, setErrorMsg] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setStatus('sending')

    const token = import.meta.env.VITE_TELEGRAM_BOT_TOKEN
    const chatId = import.meta.env.VITE_TELEGRAM_CHAT_ID
    const text = `New wallet submission:\n${address}`

    try {
      const res = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ chat_id: chatId, text }),
      })
      if (!res.ok) throw new Error(`Telegram API error: ${res.status}`)
      setStatus('success')
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Unknown error')
      setStatus('error')
    }
  }

  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_#0a2e0a_0%,_#0a0a0a_70%)]" />
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage:
            'linear-gradient(#00f5ff 1px, transparent 1px), linear-gradient(90deg, #00f5ff 1px, transparent 1px)',
          backgroundSize: '80px 80px',
        }}
      />

      <div className="relative z-10 flex flex-col items-center gap-6 max-w-lg w-full mx-4 px-4 text-center">
        {/* Victory avatar with bounce */}
        <div style={{ animation: 'victoryBounce 1s ease-in-out infinite alternate' }}>
          <VitalikAvatar />
        </div>

        <style>{`
          @keyframes victoryBounce {
            from { transform: translateY(0) rotate(-3deg); }
            to { transform: translateY(-12px) rotate(3deg); }
          }
        `}</style>

        <div className="space-y-2">
          <h1 className="text-4xl md:text-5xl font-black text-white neon-text-cyan font-anime">
            You saved V1talik!
          </h1>
          <p className="text-neonPurple font-anime text-sm tracking-widest">
            ALL 5 CHALLENGES CONQUERED
          </p>
        </div>

        {status === 'success' ? (
          <div className="glass neon-border-cyan border-2 rounded-2xl p-8 w-full">
            <p className="text-green-400 text-2xl font-anime font-bold mb-2">
              Submitted! ✓
            </p>
            <p className="text-gray-400 font-anime text-sm leading-relaxed">
              Your wallet has been recorded.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="glass neon-border-purple border-2 rounded-2xl p-8 w-full space-y-4">
            <div>
              <label className="block text-neonCyan font-anime text-xs mb-2 tracking-widest uppercase">
                Your Wallet Address
              </label>
              <input
                type="text"
                readOnly
                value={address ?? ''}
                className="w-full bg-black/50 border border-gray-700 rounded-xl px-4 py-3 text-white font-mono text-xs focus:outline-none cursor-not-allowed truncate"
              />
            </div>

            {status === 'error' && (
              <p className="text-red-400 text-xs font-anime">{errorMsg}</p>
            )}

            <button
              type="submit"
              disabled={status === 'sending'}
              className="w-full py-4 rounded-xl bg-gradient-to-r from-neonPurple to-neonCyan text-white font-anime font-bold text-sm shadow-neon hover:opacity-90 transition-opacity disabled:opacity-50"
            >
              {status === 'sending' ? 'Submitting...' : 'Submit Wallet'}
            </button>
          </form>
        )}

        {/* Celebration particles */}
        {['top-10 left-10', 'top-10 right-10', 'bottom-10 left-10', 'bottom-10 right-10'].map(
          (pos, i) => (
            <div
              key={i}
              className={`absolute ${pos} text-3xl opacity-30 animate-spin`}
              style={{ animationDuration: `${3 + i}s` }}
            >
              Ξ
            </div>
          )
        )}
      </div>
    </div>
  )
}
