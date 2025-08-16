import { useNavigate } from 'react-router-dom'

function LandingPage() {
  const navigate = useNavigate()

  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="max-w-2xl mx-auto text-center px-4">
        <div className="bg-white rounded-lg shadow-xl p-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Welcome to Estimathon MVP
          </h1>
          
          <p className="text-lg text-gray-600 mb-8">
            Test your estimation skills with 10 challenging questions. 
            For each question, provide a minimum and maximum value that you think contains the true answer.
          </p>
          
          <div className="bg-blue-50 rounded-lg p-6 mb-8">
            <h2 className="text-xl font-semibold text-blue-900 mb-3">
              How to Play
            </h2>
            <ul className="text-left text-blue-800 space-y-2">
              <li>• Answer 10 estimation questions</li>
              <li>• Provide a min and max value for each answer</li>
              <li>• A "good interval" contains the true answer</li>
              <li>• Score is calculated using the Estimathon formula</li>
              <li>• Save your score to the leaderboard!</li>
            </ul>
          </div>
          
          <button
            onClick={() => navigate('/game')}
            className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 px-8 rounded-lg text-lg transition-colors duration-200 shadow-lg hover:shadow-xl"
          >
            Start Game
          </button>
          
          <div className="mt-6">
            <button
              onClick={() => navigate('/leaderboard')}
              className="text-indigo-600 hover:text-indigo-800 font-medium"
            >
              View Leaderboard →
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default LandingPage
