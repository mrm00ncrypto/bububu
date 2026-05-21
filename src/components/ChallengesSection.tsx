import { useState } from 'react'
import { CHALLENGES } from '../data/challenges'
import ChallengeCard from './ChallengeCard'

interface Props {
  completedChallenges: number
  onChallengeComplete: () => void
}

export default function ChallengesSection({ completedChallenges, onChallengeComplete }: Props) {
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null)
  const [showResult, setShowResult] = useState(false)
  const [isWrong, setIsWrong] = useState(false)

  const challenge = CHALLENGES[completedChallenges]

  const handleAnswer = (index: number) => {
    if (showResult) return
    setSelectedAnswer(index)
    setShowResult(true)
    setIsWrong(index !== challenge.correctIndex)
  }

  const handleNext = () => {
    if (!isWrong) {
      onChallengeComplete()
    }
    setSelectedAnswer(null)
    setShowResult(false)
    setIsWrong(false)
  }

  return (
    <ChallengeCard
      challenge={challenge}
      currentIndex={completedChallenges}
      total={CHALLENGES.length}
      selectedAnswer={selectedAnswer}
      showResult={showResult}
      isWrong={isWrong}
      onAnswer={handleAnswer}
      onNext={handleNext}
    />
  )
}
