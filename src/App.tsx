import { useAccount } from 'wagmi'
import { useState, useEffect } from 'react'
import HeroSection from './components/HeroSection'
import ChallengesSection from './components/ChallengesSection'
import VictorySection from './components/VictorySection'
import { CHALLENGES } from './data/challenges'

type View = 'hero' | 'challenges'

export default function App() {
  const { isConnected } = useAccount()
  const [view, setView] = useState<View>('hero')
  const [completedChallenges, setCompletedChallenges] = useState(0)

  useEffect(() => {
    if (!isConnected) {
      setView('hero')
      setCompletedChallenges(0)
    }
  }, [isConnected])

  if (completedChallenges >= CHALLENGES.length) return <VictorySection />
  if (view === 'challenges' && isConnected)
    return (
      <ChallengesSection
        completedChallenges={completedChallenges}
        onChallengeComplete={() => setCompletedChallenges((n) => n + 1)}
      />
    )
  return <HeroSection onConnected={() => setView('challenges')} />
}
