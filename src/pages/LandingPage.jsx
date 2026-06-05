import { useNavigate } from 'react-router-dom'
import { getRandomQuestions } from '../data/questions'

const HOW_TO_PLAY = [
  'Choose from 100+ questions across 10 categories',
  'Select difficulty level and number of questions',
  'Provide a min and max value for each answer',
  'A "good interval" contains the true answer',
  'Score using the official Estimathon formula',
  'Compete on the leaderboard!',
]

function LandingPage() {
  const navigate = useNavigate()

  const handleQuickStart = () => {
    // Always start a fresh random set so Quick Start is genuinely random
    // and never replays a stale custom selection.
    const quick = getRandomQuestions(10)
    localStorage.setItem('estimathon-selected-questions', JSON.stringify(quick))
    navigate('/game')
  }

  return (
    <div className="flex items-center justify-center py-6">
      <div className="max-w-2xl mx-auto text-center px-4 animate-fade-in">
        <div className="rounded-2xl shadow-xl p-8 transition-colors duration-200 bg-white border border-gray-200 dark:bg-gray-800 dark:border-gray-700">
          <h1 className="text-4xl font-bold mb-4 text-gray-900 dark:text-white">
            Welcome to Estimathon
          </h1>

          <p className="text-lg mb-8 text-gray-600 dark:text-gray-300">
            Test your estimation skills with 100+ challenging questions! Choose your
            categories, difficulty, and number of questions.
          </p>

          <div className="rounded-xl p-6 mb-8 text-left bg-blue-50 border border-blue-200 dark:bg-blue-900/20 dark:border-blue-800">
            <h2 className="text-xl font-semibold mb-3 text-blue-900 dark:text-blue-300">
              How to Play
            </h2>
            <ul className="space-y-2 text-blue-800 dark:text-blue-200">
              {HOW_TO_PLAY.map((item) => (
                <li key={item} className="flex gap-2">
                  <span aria-hidden="true">•</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => navigate('/settings')}
              className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 px-8 rounded-lg text-lg transition-all duration-200 shadow-lg hover:shadow-xl hover:-translate-y-0.5"
            >
              Customize Game
            </button>
            <button
              onClick={handleQuickStart}
              className="bg-green-600 hover:bg-green-700 text-white font-bold py-3 px-8 rounded-lg text-lg transition-all duration-200 shadow-lg hover:shadow-xl hover:-translate-y-0.5"
            >
              Quick Start (10 Random)
            </button>
          </div>

          <div className="mt-6">
            <button
              onClick={() => navigate('/leaderboard')}
              className="font-medium transition-colors duration-200 text-indigo-600 hover:text-indigo-800 dark:text-indigo-400 dark:hover:text-indigo-300"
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
