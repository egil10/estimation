import { useState, useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  categories,
  difficulties,
  getRandomQuestions,
  getQuestionsByCategory,
  getQuestionsByDifficulty,
  getQuestionsByCategoryAndDifficulty,
} from '../data/questions'

const GAME_MODES = [
  { id: 'random', label: 'Random Mix', desc: 'Questions from all categories' },
  { id: 'category', label: 'By Category', desc: 'Choose specific topics' },
  { id: 'difficulty', label: 'By Difficulty', desc: 'Easy, medium, or hard' },
  { id: 'mixed', label: 'Category + Difficulty', desc: 'Specific topics and difficulty' },
]

function shuffle(arr) {
  return [...arr].sort(() => 0.5 - Math.random())
}

function GameSettingsPage() {
  const navigate = useNavigate()
  const [selectedCategories, setSelectedCategories] = useState(['General Knowledge'])
  const [selectedDifficulty, setSelectedDifficulty] = useState('medium')
  const [questionCount, setQuestionCount] = useState(10)
  const [gameMode, setGameMode] = useState('random')

  const handleCategoryToggle = (category) => {
    setSelectedCategories((prev) =>
      prev.includes(category) ? prev.filter((c) => c !== category) : [...prev, category]
    )
  }

  const buildQuestions = () => {
    if (gameMode === 'random') {
      return getRandomQuestions(questionCount)
    }
    if (gameMode === 'category') {
      const pool = selectedCategories.flatMap((cat) => getQuestionsByCategory(cat))
      return shuffle(pool).slice(0, questionCount)
    }
    if (gameMode === 'difficulty') {
      return shuffle(getQuestionsByDifficulty(selectedDifficulty)).slice(0, questionCount)
    }
    // mixed: every selected category at the chosen difficulty
    const pool = selectedCategories.flatMap((cat) =>
      getQuestionsByCategoryAndDifficulty(cat, selectedDifficulty, Infinity)
    )
    return shuffle(pool).slice(0, questionCount)
  }

  // Live preview of how many questions match the current selection.
  const availableCount = useMemo(() => {
    if (gameMode === 'random') return getRandomQuestions(Infinity).length
    if (gameMode === 'category')
      return selectedCategories.reduce((n, c) => n + getQuestionsByCategory(c).length, 0)
    if (gameMode === 'difficulty') return getQuestionsByDifficulty(selectedDifficulty).length
    return selectedCategories.reduce(
      (n, c) => n + getQuestionsByCategoryAndDifficulty(c, selectedDifficulty, Infinity).length,
      0
    )
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [gameMode, selectedCategories, selectedDifficulty])

  const needsCategory = gameMode === 'category' || gameMode === 'mixed'
  const isStartDisabled =
    availableCount === 0 || (needsCategory && selectedCategories.length === 0)

  const handleStartGame = () => {
    const selectedQuestions = buildQuestions()
    if (selectedQuestions.length === 0) return
    localStorage.setItem('estimathon-selected-questions', JSON.stringify(selectedQuestions))
    navigate('/game')
  }

  return (
    <div className="max-w-4xl mx-auto px-4 animate-fade-in">
      <div className="rounded-2xl shadow-xl p-6 sm:p-8 transition-colors duration-200 bg-white border border-gray-200 dark:bg-gray-800 dark:border-gray-700">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold mb-2 text-gray-900 dark:text-white">Game Settings</h1>
          <p className="text-lg text-gray-600 dark:text-gray-300">
            Customize your Estimathon experience
          </p>
        </div>

        {/* Game Mode */}
        <section className="mb-8">
          <h2 className="text-xl font-semibold mb-4 text-gray-900 dark:text-white">Game Mode</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {GAME_MODES.map((mode) => (
              <button
                key={mode.id}
                onClick={() => setGameMode(mode.id)}
                aria-pressed={gameMode === mode.id}
                className={`p-4 rounded-lg border-2 text-left transition-all duration-200 ${
                  gameMode === mode.id
                    ? 'border-indigo-500 bg-indigo-50 dark:bg-indigo-900/20'
                    : 'border-gray-200 bg-gray-50 hover:border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:hover:border-gray-500'
                }`}
              >
                <div className="font-semibold text-gray-900 dark:text-white">{mode.label}</div>
                <div className="text-sm text-gray-600 dark:text-gray-400">{mode.desc}</div>
              </button>
            ))}
          </div>
        </section>

        {/* Categories */}
        {needsCategory && (
          <section className="mb-8">
            <h2 className="text-xl font-semibold mb-4 text-gray-900 dark:text-white">Categories</h2>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => handleCategoryToggle(category)}
                  aria-pressed={selectedCategories.includes(category)}
                  className={`p-3 rounded-lg border text-sm transition-all duration-200 ${
                    selectedCategories.includes(category)
                      ? 'border-indigo-500 bg-indigo-100 text-indigo-700 dark:bg-indigo-900/30 dark:text-indigo-300'
                      : 'border-gray-200 bg-gray-50 text-gray-700 hover:border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-gray-300 dark:hover:border-gray-500'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </section>
        )}

        {/* Difficulty */}
        {(gameMode === 'difficulty' || gameMode === 'mixed') && (
          <section className="mb-8">
            <h2 className="text-xl font-semibold mb-4 text-gray-900 dark:text-white">Difficulty</h2>
            <div className="grid grid-cols-3 gap-4">
              {difficulties.map((difficulty) => (
                <button
                  key={difficulty}
                  onClick={() => setSelectedDifficulty(difficulty)}
                  aria-pressed={selectedDifficulty === difficulty}
                  className={`p-4 rounded-lg border-2 capitalize transition-all duration-200 text-gray-900 dark:text-white ${
                    selectedDifficulty === difficulty
                      ? 'border-indigo-500 bg-indigo-50 dark:bg-indigo-900/20'
                      : 'border-gray-200 bg-gray-50 hover:border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:hover:border-gray-500'
                  }`}
                >
                  {difficulty}
                </button>
              ))}
            </div>
          </section>
        )}

        {/* Question Count */}
        <section className="mb-8">
          <h2 className="text-xl font-semibold mb-4 text-gray-900 dark:text-white">
            Number of Questions
          </h2>
          <div className="flex items-center gap-4">
            <input
              type="range"
              min="5"
              max="20"
              value={questionCount}
              onChange={(e) => setQuestionCount(parseInt(e.target.value, 10))}
              className="flex-1 h-2 rounded-lg appearance-none cursor-pointer bg-gray-200 dark:bg-gray-700"
              aria-label="Number of questions"
            />
            <span className="text-lg font-semibold min-w-[3rem] text-center text-gray-900 dark:text-white tabular-nums">
              {questionCount}
            </span>
          </div>
          <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
            {availableCount} question{availableCount === 1 ? '' : 's'} available
            {availableCount > 0 && availableCount < questionCount
              ? ` — you'll play ${availableCount}.`
              : '.'}
          </p>
        </section>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button
            onClick={() => navigate('/')}
            className="px-6 py-3 rounded-lg font-semibold transition-colors duration-200 bg-gray-200 text-gray-700 hover:bg-gray-300 dark:bg-gray-700 dark:text-gray-300 dark:hover:bg-gray-600"
          >
            Back to Home
          </button>
          <button
            onClick={handleStartGame}
            disabled={isStartDisabled}
            className={`px-8 py-3 rounded-lg font-semibold transition-colors duration-200 ${
              isStartDisabled
                ? 'bg-gray-400 cursor-not-allowed text-white'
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
