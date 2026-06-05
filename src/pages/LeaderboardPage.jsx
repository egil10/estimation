import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'

function LeaderboardPage() {
  const navigate = useNavigate()
  const [leaderboard, setLeaderboard] = useState([])

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem('estimathon-leaderboard') || '[]')
    // Estimathon scoring: lower is better, so rank ascending.
    saved.sort((a, b) => a.score - b.score)
    setLeaderboard(saved)
  }, [])

  const clearLeaderboard = () => {
    if (window.confirm('Are you sure you want to clear the leaderboard? This action cannot be undone.')) {
      localStorage.removeItem('estimathon-leaderboard')
      setLeaderboard([])
    }
  }

  const formatDate = (dateString) =>
    new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    })

  const medals = ['🥇', '🥈', '🥉']

  return (
    <div className="max-w-4xl mx-auto px-4 animate-fade-in">
      <div className="rounded-2xl shadow-xl p-6 sm:p-8 transition-colors duration-200 bg-white border border-gray-200 dark:bg-gray-800 dark:border-gray-700">
        <div className="flex justify-between items-center mb-2">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Leaderboard</h1>
          <button
            onClick={() => navigate('/')}
            className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-2 px-6 rounded-md transition-colors duration-200"
          >
            Back to Home
          </button>
        </div>
        <p className="text-sm text-gray-500 dark:text-gray-400 mb-8">
          Ranked by score — lower is better.
        </p>

        {leaderboard.length === 0 ? (
          <div className="text-center py-12">
            <div className="text-gray-500 dark:text-gray-400 text-lg mb-4">
              No scores yet! Be the first to play and set a record.
            </div>
            <button
              onClick={() => navigate('/settings')}
              className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 px-8 rounded-lg text-lg transition-colors duration-200"
            >
              Start Playing
            </button>
          </div>
        ) : (
          <>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-200 dark:border-gray-700">
                    {['Rank', 'Team Name', 'Score', 'Good Intervals', 'Accuracy', 'Date'].map((h) => (
                      <th
                        key={h}
                        className="text-left py-3 px-4 font-semibold text-gray-900 dark:text-gray-100 whitespace-nowrap"
                      >
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {leaderboard.map((entry, index) => (
                    <tr
                      key={`${entry.teamName}-${entry.date}-${index}`}
                      className={`border-b border-gray-100 dark:border-gray-700/60 hover:bg-gray-50 dark:hover:bg-gray-700/40 transition-colors ${
                        index === 0 ? 'bg-yellow-50 dark:bg-yellow-900/10' : ''
                      }`}
                    >
                      <td className="py-4 px-4">
                        <div className="flex items-center">
                          {medals[index] && <span className="mr-2">{medals[index]}</span>}
                          <span
                            className={`font-semibold ${
                              index === 0
                                ? 'text-yellow-600 dark:text-yellow-400'
                                : 'text-gray-700 dark:text-gray-300'
                            }`}
                          >
                            #{index + 1}
                          </span>
                        </div>
                      </td>
                      <td className="py-4 px-4 font-medium text-gray-900 dark:text-white">
                        {entry.teamName}
                      </td>
                      <td className="py-4 px-4">
                        <span className="font-bold text-lg text-indigo-600 dark:text-indigo-400 tabular-nums">
                          {entry.score.toLocaleString()}
                        </span>
                      </td>
                      <td className="py-4 px-4">
                        <span className="text-green-600 dark:text-green-400 font-medium tabular-nums">
                          {entry.goodIntervals}/{entry.totalQuestions}
                        </span>
                      </td>
                      <td className="py-4 px-4">
                        <span className="text-purple-600 dark:text-purple-400 font-medium tabular-nums">
                          {Math.round((entry.goodIntervals / entry.totalQuestions) * 100)}%
                        </span>
                      </td>
                      <td className="py-4 px-4 text-sm text-gray-500 dark:text-gray-400 whitespace-nowrap">
                        {formatDate(entry.date)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="mt-8 text-center">
              <button
                onClick={clearLeaderboard}
                className="bg-red-600 hover:bg-red-700 text-white font-bold py-2 px-6 rounded-md transition-colors duration-200"
              >
                Clear Leaderboard
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  )
}

export default LeaderboardPage
