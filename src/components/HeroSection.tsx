import { ConnectButton } from '@rainbow-me/rainbowkit'
import { useAccount } from 'wagmi'
import { useEffect } from 'react'
import VitalikAvatar from './avatars/VitalikAvatar'

interface Props {
  onConnected: () => void
}

export default function HeroSection({ onConnected }: Props) {
  const { isConnected } = useAccount()

  useEffect(() => {
    if (isConnected) onConnected()
  }, [isConnected, onConnected])

  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden scanline">
      {/* Background */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_#1a0a2e_0%,_#0a0a0a_70%)]" />
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage:
            'linear-gradient(#b44fff 1px, transparent 1px), linear-gradient(90deg, #b44fff 1px, transparent 1px)',
          backgroundSize: '80px 80px',
        }}
      />

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center gap-6 px-4 text-center">
        <div className="space-y-2">
          <p className="text-neonCyan text-sm font-anime tracking-[0.3em] uppercase neon-text-cyan">
            The Ethereum Universe Needs You
          </p>
          <h1 className="text-6xl md:text-8xl font-black text-white neon-text-purple font-anime tracking-wider">
            help V1talik
          </h1>
        </div>

        {/* Character scene */}
        <div className="relative flex items-end justify-center mt-4">
          <div style={{ transform: 'scale(1.15)' }}>
            <VitalikAvatar />
          </div>
        </div>

        {/* Wallet connect */}
        <div className="flex flex-col items-center gap-3 mt-4">
          <ConnectButton label="Connect Wallet to Begin" />
          <p className="text-gray-500 text-xs font-anime tracking-widest">
            CONNECT WALLET · ACCESS CHALLENGES · SAVE V1TALIK
          </p>
        </div>
      </div>

      {/* Floating Ξ decorations */}
      {[
        { pos: 'top-12 left-16', delay: '0s', size: 'text-4xl' },
        { pos: 'bottom-24 right-12', delay: '0.7s', size: 'text-3xl' },
        { pos: 'top-1/3 right-1/4', delay: '1.4s', size: 'text-2xl' },
        { pos: 'bottom-1/3 left-1/5', delay: '0.4s', size: 'text-5xl' },
      ].map((item, i) => (
        <div
          key={i}
          className={`absolute ${item.pos} ${item.size} text-neonPurple opacity-15 animate-bounce select-none`}
          style={{ animationDelay: item.delay }}
        >
          Ξ
        </div>
      ))}
    </div>
  )
}
