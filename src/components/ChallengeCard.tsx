import type { Challenge } from '../data/challenges'

interface Props {
  challenge: Challenge
  currentIndex: number
  total: number
  selectedAnswer: number | null
  showResult: boolean
  isWrong: boolean
  onAnswer: (i: number) => void
  onNext: () => void
}

const LABELS = ['A', 'B', 'C', 'D']

export default function ChallengeCard({
  challenge,
  currentIndex,
  total,
  selectedAnswer,
  showResult,
  isWrong,
  onAnswer,
  onNext,
}: Props) {
  const getButtonStyle = (i: number) => {
    if (!showResult)
      return 'glass border border-gray-600 text-white hover:border-neonPurple hover:neon-border-purple cursor-pointer'
    if (i === challenge.correctIndex)
      return 'bg-green-900/60 border-2 border-green-400 text-green-200'
    if (i === selectedAnswer && isWrong)
      return 'bg-red-900/60 border-2 border-red-500 text-red-200'
    return 'glass border border-gray-700 text-gray-500 cursor-not-allowed'
  }

  const isLastChallenge = currentIndex === total - 1

  return (
    <div
      className="relative min-h-screen flex items-center justify-center"
      style={{
        backgroundImage: `url(${challenge.bgImage})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black/75" />

      {/* Progress dots */}
      <div className="absolute top-6 left-0 right-0 flex items-center justify-center gap-2 z-20">
        {Array.from({ length: total }).map((_, i) => (
          <div
            key={i}
            className={`rounded-full border-2 transition-all duration-300 ${
              i < currentIndex
                ? 'w-3 h-3 bg-neonCyan border-neonCyan'
                : i === currentIndex
                  ? 'w-4 h-4 bg-neonPurple border-neonPurple animate-pulse'
                  : 'w-3 h-3 bg-transparent border-gray-600'
            }`}
          />
        ))}
        <span className="text-white text-xs font-anime ml-2 opacity-70">
          {currentIndex + 1}/{total}
        </span>
      </div>

      {/* Card */}
      <div className="relative z-10 glass rounded-2xl neon-border-purple border-2 p-8 max-w-2xl w-full mx-4">
        <div className="mb-6 text-center">
          <p className="text-neonCyan text-xs font-anime tracking-[0.25em] uppercase mb-2 neon-text-cyan">
            {challenge.subtitle}
          </p>
          <h2 className="text-3xl font-black text-white neon-text-purple font-anime">
            {challenge.title}
          </h2>
        </div>

        <p className="text-white text-base mb-6 text-center leading-relaxed font-anime">
          {challenge.question}
        </p>

        <div className="grid grid-cols-1 gap-3">
          {challenge.answers.map((answer, i) => (
            <button
              key={i}
              onClick={() => onAnswer(i)}
              disabled={showResult}
              className={`${getButtonStyle(i)} rounded-xl px-5 py-4 text-left font-anime transition-all duration-200 text-sm`}
            >
              <span className="text-neonCyan mr-3 font-bold">{LABELS[i]}.</span>
              {answer}
            </button>
          ))}
        </div>

        {showResult && (
          <div className="mt-6 flex flex-col items-center gap-4">
            {isWrong ? (
              <p className="text-red-400 font-anime text-center text-sm">
                ✗ Wrong! V1talik needs a stronger champion — try again!
              </p>
            ) : (
              <p className="text-green-400 font-anime text-center text-sm animate-pulse">
                ✓ Correct! V1talik grows stronger!
              </p>
            )}
            <button
              onClick={onNext}
              className="px-8 py-3 rounded-xl bg-neonPurple text-white font-anime font-bold shadow-neon hover:opacity-90 transition-opacity text-sm"
            >
              {isWrong ? 'Try Again' : isLastChallenge ? 'Claim Victory!' : 'Next Challenge →'}
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
