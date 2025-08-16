import { useState, useEffect } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { questions } from '../data/questions'
import { calculateScore, checkAnswer } from '../utils/scoring'

function ScoringPage() {
  const location = useLocation()
  const navigate = useNavigate()
  const [scoreData, setScoreData] = useState(null)
  const [showSaveForm, setShowSaveForm] = useState(false)
  const [teamName, setTeamName] = useState('')
  const [saved, setSaved] = useState(false)

  useEffect(() => {
    if (location.state?.answers) {
      const scoreResult = calculateScore(location.state.answers, questions)
      setScoreData(scoreResult)
    } else {
      // Redirect to game if no answers
      navigate('/game')
    }
  }, [location.state, navigate])

  const handleSaveScore = () => {
    if (!teamName.trim()) return

    const leaderboard = JSON.parse(localStorage.getItem('estimathon-leaderboard') || '[]')
    const newEntry = {
      teamName: teamName.trim(),
      score: scoreData.score,
      goodIntervals: scoreData.goodIntervals,
      totalQuestions: scoreData.totalQuestions,
      date: new Date().toISOString()
    }
    
    leaderboard.push(newEntry)
    leaderboard.sort((a, b) => b.score - a.score) // Sort by score descending
    
    localStorage.setItem('estimathon-leaderboard', JSON.stringify(leaderboard))
    setSaved(true)
  }

  if (!scoreData) {
    return <div className="text-center py-8">Loading...</div>
  }

  return (
    <div className="max-w-6xl mx-auto px-4">
      <div className="bg-white rounded-lg shadow-xl p-8">
        {/* Score Summary */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Game Complete!
          </h1>
          
          <div className="bg-gradient-to-r from-indigo-500 to-purple-600 text-white rounded-lg p-6 mb-6">
            <div className="text-6xl font-bold mb-2">
              {scoreData.score.toLocaleString()}
            </div>
            <div className="text-xl">Final Score</div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            <div className="bg-green-50 rounded-lg p-4">
              <div className="text-2xl font-bold text-green-600">
                {scoreData.goodIntervals}
              </div>
              <div className="text-green-700">Good Intervals</div>
            </div>
            <div className="bg-blue-50 rounded-lg p-4">
              <div className="text-2xl font-bold text-blue-600">
                {scoreData.totalQuestions}
              </div>
              <div className="text-blue-700">Total Questions</div>
            </div>
            <div className="bg-purple-50 rounded-lg p-4">
              <div className="text-2xl font-bold text-purple-600">
                {Math.round((scoreData.goodIntervals / scoreData.totalQuestions) * 100)}%
              </div>
              <div className="text-purple-700">Accuracy</div>
            </div>
          </div>
        </div>

        {/* Detailed Results */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            Detailed Results
          </h2>
          
          <div className="space-y-4">
            {questions.map((question, index) => {
              const answer = location.state.answers[index]
              const result = checkAnswer(answer, question.answer)
              
              return (
                <div 
                  key={index}
                  className={`border rounded-lg p-4 ${
                    result.isCorrect 
                      ? 'border-green-200 bg-green-50' 
                      : 'border-red-200 bg-red-50'
                  }`}
                >
                  <div className="flex justify-between items-start">
                    <div className="flex-1">
                      <h3 className="font-semibold text-gray-900 mb-2">
                        {index + 1}. {question.question}
                      </h3>
                      
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                        <div>
                          <span className="font-medium">Your Answer:</span>
                          <div className="text-gray-600">
                            {answer ? `${answer.min} - ${answer.max}` : 'No answer'}
                          </div>
                        </div>
                        <div>
                          <span className="font-medium">Correct Answer:</span>
                          <div className="text-gray-600">
                            {question.answer.toLocaleString()}
                          </div>
                        </div>
                        <div>
                          <span className="font-medium">Result:</span>
                          <div className={result.isCorrect ? 'text-green-600' : 'text-red-600'}>
                            {result.message}
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    <div className={`ml-4 px-3 py-1 rounded-full text-sm font-medium ${
                      result.isCorrect 
                        ? 'bg-green-100 text-green-800' 
                        : 'bg-red-100 text-red-800'
                    }`}>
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
              <div className="bg-gray-50 rounded-lg p-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-4">
                  Save Your Score
                </h3>
                <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                  <input
                    type="text"
                    value={teamName}
                    onChange={(e) => setTeamName(e.target.value)}
                    placeholder="Enter your team name"
                    className="px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                    maxLength={50}
                  />
                  <button
                    onClick={handleSaveScore}
                    disabled={!teamName.trim()}
                    className="bg-green-600 hover:bg-green-700 disabled:bg-gray-400 text-white font-bold py-2 px-6 rounded-md transition-colors duration-200"
                  >
                    Save Score
                  </button>
                </div>
              </div>
            )}
          </div>
        ) : (
          <div className="text-center">
            <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-4">
              <div className="text-green-800 font-medium">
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
            onClick={() => navigate('/game')}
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
