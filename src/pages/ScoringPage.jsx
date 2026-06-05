import { useState, useEffect, useMemo } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { calculateScore, checkAnswer } from '../utils/scoring'

function ScoringPage() {
  const location = useLocation()
  const navigate = useNavigate()
  const [showSaveForm, setShowSaveForm] = useState(false)
  const [teamName, setTeamName] = useState('')
  const [saved, setSaved] = useState(false)

  const answers = location.state?.answers
  // Score against the questions the player actually answered — not the full
  // question bank. (Previously this used the entire import, which produced
  // incorrect scores for any custom or quick game.)
  const playedQuestions = location.state?.questions

  useEffect(() => {
    if (!answers || !playedQuestions) navigate('/game')
  }, [answers, playedQuestions, navigate])

  const scoreData = useMemo(() => {
    if (!answers || !playedQuestions) return null
    return calculateScore(answers, playedQuestions)
  }, [answers, playedQuestions])

  const handleSaveScore = () => {
    if (!teamName.trim() || !scoreData) return
    const leaderboard = JSON.parse(localStorage.getItem('estimathon-leaderboard') || '[]')
    leaderboard.push({
      teamName: teamName.trim(),
      score: scoreData.score,
      goodIntervals: scoreData.goodIntervals,
      totalQuestions: scoreData.totalQuestions,
      date: new Date().toISOString(),
    })
    leaderboard.sort((a, b) => a.score - b.score) // lower is better
    localStorage.setItem('estimathon-leaderboard', JSON.stringify(leaderboard))
    setSaved(true)
  }

  if (!scoreData) {
    return <div className="text-center py-8 text-gray-500 dark:text-gray-400">Loading…</div>
  }

  const accuracy = Math.round((scoreData.goodIntervals / scoreData.totalQuestions) * 100)

  return (
    <div className="max-w-6xl mx-auto px-4 animate-fade-in">
      <div className="rounded-2xl shadow-xl p-6 sm:p-8 transition-colors duration-200 bg-white border border-gray-200 dark:bg-gray-800 dark:border-gray-700">
        {/* Score Summary */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold mb-4 text-gray-900 dark:text-white">Game Complete!</h1>

          <div className="bg-gradient-to-r from-indigo-500 to-purple-600 text-white rounded-xl p-6 mb-6 shadow-lg">
            <div className="text-6xl font-bold mb-2 tabular-nums">
              {scoreData.score.toLocaleString()}
            </div>
            <div className="text-xl">Final Score</div>
            <div className="text-sm text-indigo-100 mt-1">Lower is better</div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
            <div className="rounded-xl p-4 bg-green-50 dark:bg-green-900/20">
              <div className="text-2xl font-bold text-green-600 dark:text-green-400">
                {scoreData.goodIntervals}
              </div>
              <div className="text-green-700 dark:text-green-300">Good Intervals</div>
            </div>
            <div className="rounded-xl p-4 bg-blue-50 dark:bg-blue-900/20">
              <div className="text-2xl font-bold text-blue-600 dark:text-blue-400">
                {scoreData.totalQuestions}
              </div>
              <div className="text-blue-700 dark:text-blue-300">Total Questions</div>
            </div>
            <div className="rounded-xl p-4 bg-purple-50 dark:bg-purple-900/20">
              <div className="text-2xl font-bold text-purple-600 dark:text-purple-400">
                {accuracy}%
              </div>
              <div className="text-purple-700 dark:text-purple-300">Accuracy</div>
            </div>
          </div>
        </div>

        {/* Detailed Results */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">Detailed Results</h2>

          <div className="space-y-4">
            {playedQuestions.map((question, index) => {
              const answer = answers[index]
              const result = checkAnswer(answer, question.answer)

              return (
                <div
                  key={question.id ?? index}
                  className={`border rounded-xl p-4 ${
                    result.isCorrect
                      ? 'border-green-200 bg-green-50 dark:border-green-800 dark:bg-green-900/20'
                      : 'border-red-200 bg-red-50 dark:border-red-800 dark:bg-red-900/20'
                  }`}
                >
                  <div className="flex justify-between items-start gap-4">
                    <div className="flex-1">
                      <h3 className="font-semibold mb-2 text-gray-900 dark:text-white">
                        {index + 1}. {question.question}
                      </h3>

                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                        <div>
                          <span className="font-medium text-gray-700 dark:text-gray-300">
                            Your Answer:
                          </span>
                          <div className="text-gray-600 dark:text-gray-400 tabular-nums">
                            {answer && answer.min !== '' && answer.max !== ''
                              ? `${Number(answer.min).toLocaleString()} – ${Number(
                                  answer.max
                                ).toLocaleString()}`
                              : 'No answer'}
                          </div>
                        </div>
                        <div>
                          <span className="font-medium text-gray-700 dark:text-gray-300">
                            Correct Answer:
                          </span>
                          <div className="text-gray-600 dark:text-gray-400 tabular-nums">
                            {question.answer.toLocaleString()}
                          </div>
                        </div>
                        <div>
                          <span className="font-medium text-gray-700 dark:text-gray-300">
                            Result:
                          </span>
                          <div
                            className={
                              result.isCorrect
                                ? 'text-green-600 dark:text-green-400'
                                : 'text-red-600 dark:text-red-400'
                            }
                          >
                            {result.message}
                          </div>
                        </div>
                      </div>

                      {question.explanation && (
                        <p className="mt-3 text-sm text-gray-500 dark:text-gray-400">
                          {question.explanation}
                        </p>
                      )}
                    </div>

                    <div
                      className={`px-3 py-1 rounded-full text-sm font-medium ${
                        result.isCorrect
                          ? 'bg-green-100 text-green-800 dark:bg-green-900/40 dark:text-green-300'
                          : 'bg-red-100 text-red-800 dark:bg-red-900/40 dark:text-red-300'
                      }`}
                    >
                      {result.isCorrect ? '✓' : '✗'}
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        {/* Save Score Section */}
        {!saved ? (
          <div className="text-center">
            {!showSaveForm ? (
              <button
                onClick={() => setShowSaveForm(true)}
                className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 px-8 rounded-lg text-lg transition-colors duration-200"
              >
                Save Score to Leaderboard
              </button>
            ) : (
              <div className="rounded-xl p-6 bg-gray-50 dark:bg-gray-700/50">
                <h3 className="text-xl font-semibold mb-4 text-gray-900 dark:text-white">
                  Save Your Score
                </h3>
                <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                  <input
                    type="text"
                    value={teamName}
                    onChange={(e) => setTeamName(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleSaveScore()}
                    placeholder="Enter your team name"
                    className="px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent border-gray-300 bg-white text-gray-900 placeholder-gray-500 dark:border-gray-600 dark:bg-gray-700 dark:text-white dark:placeholder-gray-400"
                    maxLength={50}
                    autoFocus
                  />
                  <button
                    onClick={handleSaveScore}
                    disabled={!teamName.trim()}
                    className="bg-green-600 hover:bg-green-700 disabled:bg-gray-400 disabled:cursor-not-allowed text-white font-bold py-2 px-6 rounded-md transition-colors duration-200"
                  >
                    Save Score
                  </button>
                </div>
              </div>
            )}
          </div>
        ) : (
          <div className="text-center">
            <div className="rounded-lg p-4 mb-4 bg-green-50 border border-green-200 dark:bg-green-900/20 dark:border-green-800">
              <div className="text-green-800 dark:text-green-300 font-medium">
                Score saved successfully!
              </div>
            </div>
          </div>
        )}

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center mt-8">
          <button
            onClick={() => navigate('/leaderboard')}
            className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-6 rounded-md transition-colors duration-200"
          >
            View Leaderboard
          </button>
          <button
            onClick={() => navigate('/settings')}
            className="bg-gray-600 hover:bg-gray-700 text-white font-bold py-2 px-6 rounded-md transition-colors duration-200"
          >
            Play Again
          </button>
          <button
            onClick={() => navigate('/')}
            className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-2 px-6 rounded-md transition-colors duration-200"
          >
            Back to Home
          </button>
        </div>
      </div>
    </div>
  )
}

export default ScoringPage
