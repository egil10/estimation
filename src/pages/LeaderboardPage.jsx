import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'

function LeaderboardPage() {
  const navigate = useNavigate()
  const [leaderboard, setLeaderboard] = useState([])

  useEffect(() => {
    const savedLeaderboard = JSON.parse(localStorage.getItem('estimathon-leaderboard') || '[]')
    setLeaderboard(savedLeaderboard)
  }, [])

  const clearLeaderboard = () => {
    if (window.confirm('Are you sure you want to clear the leaderboard? This action cannot be undone.')) {
      localStorage.removeItem('estimathon-leaderboard')
      setLeaderboard([])
    }
  }

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  return (
    <div className="max-w-4xl mx-auto px-4">
      <div className="bg-white rounded-lg shadow-xl p-8">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900">
            Leaderboard
          </h1>
          <button
            onClick={() => navigate('/')}
            className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-2 px-6 rounded-md transition-colors duration-200"
          >
            Back to Home
          </button>
        </div>

        {leaderboard.length === 0 ? (
          <div className="text-center py-12">
            <div className="text-gray-500 text-lg mb-4">
              No scores yet! Be the first to play and set a record.
            </div>
            <button
              onClick={() => navigate('/game')}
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
                  <tr className="border-b border-gray-200">
                    <th className="text-left py-3 px-4 font-semibold text-gray-900">Rank</th>
                    <th className="text-left py-3 px-4 font-semibold text-gray-900">Team Name</th>
                    <th className="text-left py-3 px-4 font-semibold text-gray-900">Score</th>
                    <th className="text-left py-3 px-4 font-semibold text-gray-900">Good Intervals</th>
                    <th className="text-left py-3 px-4 font-semibold text-gray-900">Accuracy</th>
                    <th className="text-left py-3 px-4 font-semibold text-gray-900">Date</th>
                  </tr>
                </thead>
                <tbody>
                  {leaderboard.map((entry, index) => (
                    <tr 
                      key={index} 
                      className={`border-b border-gray-100 hover:bg-gray-50 ${
                        index === 0 ? 'bg-yellow-50' : ''
                      }`}
                    >
                      <td className="py-4 px-4">
                        <div className="flex items-center">
                          {index === 0 && (
                            <span className="text-yellow-500 mr-2">🥇</span>
                          )}
                          {index === 1 && (
                            <span className="text-gray-400 mr-2">🥈</span>
                          )}
                          {index === 2 && (
                            <span className="text-orange-500 mr-2">🥉</span>
                          )}
                          <span className={`font-semibold ${
                            index === 0 ? 'text-yellow-600' : 'text-gray-700'
                          }`}>
                            #{index + 1}
                          </span>
                        </div>
                      </td>
                      <td className="py-4 px-4 font-medium text-gray-900">
                        {entry.teamName}
                      </td>
                      <td className="py-4 px-4">
                        <span className="font-bold text-lg text-indigo-600">
                          {entry.score.toLocaleString()}
                        </span>
                      </td>
                      <td className="py-4 px-4">
                        <span className="text-green-600 font-medium">
                          {entry.goodIntervals}/{entry.totalQuestions}
                        </span>
                      </td>
                      <td className="py-4 px-4">
                        <span className="text-purple-600 font-medium">
                          {Math.round((entry.goodIntervals / entry.totalQuestions) * 100)}%
                        </span>
                      </td>
                      <td className="py-4 px-4 text-sm text-gray-500">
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
