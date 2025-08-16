import { useNavigate } from 'react-router-dom'
import { useTheme } from '../context/ThemeContext'

function LandingPage() {
  const navigate = useNavigate()
  const { isDarkMode } = useTheme()

  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="max-w-2xl mx-auto text-center px-4">
        <div className={`rounded-lg shadow-xl p-8 transition-colors duration-200 ${
          isDarkMode 
            ? 'bg-gray-800 border border-gray-700' 
            : 'bg-white border border-gray-200'
        }`}>
          <h1 className={`text-4xl font-bold mb-4 ${
            isDarkMode ? 'text-white' : 'text-gray-900'
          }`}>
            Welcome to Estimathon MVP
          </h1>
          
          <p className={`text-lg mb-8 ${
            isDarkMode ? 'text-gray-300' : 'text-gray-600'
          }`}>
            Test your estimation skills with 100+ challenging questions! 
            Choose your categories, difficulty, and number of questions.
          </p>
          
          <div className={`rounded-lg p-6 mb-8 ${
            isDarkMode 
              ? 'bg-blue-900/20 border border-blue-800' 
              : 'bg-blue-50 border border-blue-200'
          }`}>
            <h2 className={`text-xl font-semibold mb-3 ${
              isDarkMode ? 'text-blue-300' : 'text-blue-900'
            }`}>
              How to Play
            </h2>
            <ul className={`text-left space-y-2 ${
              isDarkMode ? 'text-blue-200' : 'text-blue-800'
            }`}>
              <li>• Choose from 100+ questions across 10 categories</li>
              <li>• Select difficulty level and number of questions</li>
              <li>• Provide min and max values for each answer</li>
              <li>• A "good interval" contains the true answer</li>
              <li>• Score using the official Estimathon formula</li>
              <li>• Compete on the leaderboard!</li>
            </ul>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => navigate('/settings')}
              className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 px-8 rounded-lg text-lg transition-colors duration-200 shadow-lg hover:shadow-xl"
            >
              Customize Game
            </button>
            <button
              onClick={() => navigate('/game')}
              className="bg-green-600 hover:bg-green-700 text-white font-bold py-3 px-8 rounded-lg text-lg transition-colors duration-200 shadow-lg hover:shadow-xl"
            >
              Quick Start (10 Random)
            </button>
          </div>
          
          <div className="mt-6">
            <button
              onClick={() => navigate('/leaderboard')}
              className={`font-medium transition-colors duration-200 ${
                isDarkMode 
                  ? 'text-indigo-400 hover:text-indigo-300' 
                  : 'text-indigo-600 hover:text-indigo-800'
              }`}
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
