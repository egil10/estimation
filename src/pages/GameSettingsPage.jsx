import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useTheme } from '../context/ThemeContext'
import { categories, difficulties, getRandomQuestions, getQuestionsByCategory, getQuestionsByDifficulty, getQuestionsByCategoryAndDifficulty } from '../data/questions'

function GameSettingsPage() {
  const navigate = useNavigate()
  const { isDarkMode } = useTheme()
  const [selectedCategories, setSelectedCategories] = useState(['General Knowledge'])
  const [selectedDifficulty, setSelectedDifficulty] = useState('medium')
  const [questionCount, setQuestionCount] = useState(10)
  const [gameMode, setGameMode] = useState('random')

  const handleCategoryToggle = (category) => {
    setSelectedCategories(prev => 
      prev.includes(category)
        ? prev.filter(c => c !== category)
        : [...prev, category]
    )
  }

  const handleStartGame = () => {
    let selectedQuestions = []
    
    if (gameMode === 'random') {
      selectedQuestions = getRandomQuestions(questionCount)
    } else if (gameMode === 'category') {
      if (selectedCategories.length === 1) {
        selectedQuestions = getQuestionsByCategory(selectedCategories[0]).slice(0, questionCount)
      } else {
        // Mix questions from multiple categories
        const allQuestions = selectedCategories.flatMap(cat => getQuestionsByCategory(cat))
        selectedQuestions = allQuestions.sort(() => 0.5 - Math.random()).slice(0, questionCount)
      }
    } else if (gameMode === 'difficulty') {
      selectedQuestions = getQuestionsByDifficulty(selectedDifficulty).slice(0, questionCount)
    } else if (gameMode === 'mixed') {
      selectedQuestions = getQuestionsByCategoryAndDifficulty(
        selectedCategories[0], 
        selectedDifficulty, 
        questionCount
      )
    }

    // Store selected questions in localStorage for the game
    localStorage.setItem('estimathon-selected-questions', JSON.stringify(selectedQuestions))
    navigate('/game')
  }

  const isStartDisabled = selectedCategories.length === 0 || questionCount < 1

  return (
    <div className="max-w-4xl mx-auto px-4">
      <div className={`rounded-lg shadow-xl p-8 transition-colors duration-200 ${
        isDarkMode 
          ? 'bg-gray-800 border border-gray-700' 
          : 'bg-white border border-gray-200'
      }`}>
        <div className="text-center mb-8">
          <h1 className={`text-3xl font-bold mb-4 ${
            isDarkMode ? 'text-white' : 'text-gray-900'
          }`}>
            Game Settings
          </h1>
          <p className={`text-lg ${
            isDarkMode ? 'text-gray-300' : 'text-gray-600'
          }`}>
            Customize your Estimathon experience
          </p>
        </div>

        {/* Game Mode Selection */}
        <div className="mb-8">
          <h2 className={`text-xl font-semibold mb-4 ${
            isDarkMode ? 'text-white' : 'text-gray-900'
          }`}>
            Game Mode
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              { id: 'random', label: 'Random Mix', desc: 'Questions from all categories' },
              { id: 'category', label: 'By Category', desc: 'Choose specific topics' },
              { id: 'difficulty', label: 'By Difficulty', desc: 'Easy, medium, or hard' },
              { id: 'mixed', label: 'Category + Difficulty', desc: 'Specific topic and difficulty' }
            ].map(mode => (
              <button
                key={mode.id}
                onClick={() => setGameMode(mode.id)}
                className={`p-4 rounded-lg border-2 transition-all duration-200 ${
                  gameMode === mode.id
                    ? 'border-indigo-500 bg-indigo-50 dark:bg-indigo-900/20'
                    : isDarkMode
                    ? 'border-gray-600 bg-gray-700 hover:border-gray-500'
                    : 'border-gray-200 bg-gray-50 hover:border-gray-300'
                }`}
              >
                <div className={`font-semibold ${
                  isDarkMode ? 'text-white' : 'text-gray-900'
                }`}>
                  {mode.label}
                </div>
                <div className={`text-sm ${
                  isDarkMode ? 'text-gray-400' : 'text-gray-600'
                }`}>
                  {mode.desc}
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Category Selection */}
        {(gameMode === 'category' || gameMode === 'mixed') && (
          <div className="mb-8">
            <h2 className={`text-xl font-semibold mb-4 ${
              isDarkMode ? 'text-white' : 'text-gray-900'
            }`}>
              Categories
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3">
              {categories.map(category => (
                <button
                  key={category}
                  onClick={() => handleCategoryToggle(category)}
                  className={`p-3 rounded-lg border transition-all duration-200 ${
                    selectedCategories.includes(category)
                      ? 'border-indigo-500 bg-indigo-100 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300'
                      : isDarkMode
                      ? 'border-gray-600 bg-gray-700 hover:border-gray-500 text-gray-300'
                      : 'border-gray-200 bg-gray-50 hover:border-gray-300 text-gray-700'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Difficulty Selection */}
        {(gameMode === 'difficulty' || gameMode === 'mixed') && (
          <div className="mb-8">
            <h2 className={`text-xl font-semibold mb-4 ${
              isDarkMode ? 'text-white' : 'text-gray-900'
            }`}>
              Difficulty
            </h2>
            <div className="grid grid-cols-3 gap-4">
              {difficulties.map(difficulty => (
                <button
                  key={difficulty}
                  onClick={() => setSelectedDifficulty(difficulty)}
                  className={`p-4 rounded-lg border-2 transition-all duration-200 capitalize ${
                    selectedDifficulty === difficulty
                      ? 'border-indigo-500 bg-indigo-50 dark:bg-indigo-900/20'
                      : isDarkMode
                      ? 'border-gray-600 bg-gray-700 hover:border-gray-500'
                      : 'border-gray-200 bg-gray-50 hover:border-gray-300'
                  }`}
                >
                  {difficulty}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Question Count */}
        <div className="mb-8">
          <h2 className={`text-xl font-semibold mb-4 ${
            isDarkMode ? 'text-white' : 'text-gray-900'
          }`}>
            Number of Questions
          </h2>
          <div className="flex items-center space-x-4">
            <input
              type="range"
              min="5"
              max="20"
              value={questionCount}
              onChange={(e) => setQuestionCount(parseInt(e.target.value))}
              className="flex-1 h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer dark:bg-gray-700"
            />
            <span className={`text-lg font-semibold min-w-[3rem] ${
              isDarkMode ? 'text-white' : 'text-gray-900'
            }`}>
              {questionCount}
            </span>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button
            onClick={() => navigate('/')}
            className={`px-6 py-3 rounded-lg font-semibold transition-colors duration-200 ${
              isDarkMode
                ? 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }`}
          >
            Back to Home
          </button>
          <button
            onClick={handleStartGame}
            disabled={isStartDisabled}
            className={`px-8 py-3 rounded-lg font-semibold transition-colors duration-200 ${
              isStartDisabled
                ? 'bg-gray-400 cursor-not-allowed'
                : 'bg-indigo-600 hover:bg-indigo-700 text-white'
            }`}
          >
            Start Game
          </button>
        </div>
      </div>
    </div>
  )
}

export default GameSettingsPage
