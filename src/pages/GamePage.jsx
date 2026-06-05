import { useState, useEffect, useCallback } from 'react'
import { useNavigate } from 'react-router-dom'
import { getRandomQuestions } from '../data/questions'

function GamePage() {
  const navigate = useNavigate()
  const [selectedQuestions, setSelectedQuestions] = useState([])
  const [answers, setAnswers] = useState([])
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [errors, setErrors] = useState({})

  useEffect(() => {
    // Use the questions chosen on the settings/quick-start screen, or fall
    // back to a fresh random set if the player navigated here directly.
    const saved = localStorage.getItem('estimathon-selected-questions')
    let questionsToUse
    try {
      questionsToUse = saved ? JSON.parse(saved) : getRandomQuestions(10)
    } catch {
      questionsToUse = getRandomQuestions(10)
    }
    if (!Array.isArray(questionsToUse) || questionsToUse.length === 0) {
      questionsToUse = getRandomQuestions(10)
    }
    setSelectedQuestions(questionsToUse)
    setAnswers(Array(questionsToUse.length).fill(null))
  }, [])

  const handleAnswerChange = (questionIndex, field, value) => {
    const numValue = value === '' ? '' : Number(value)
    setAnswers((prev) => {
      const newAnswers = [...prev]
      const existing = newAnswers[questionIndex] || { min: '', max: '' }
      newAnswers[questionIndex] = { ...existing, [field]: numValue }
      return newAnswers
    })
    setErrors((prev) => ({ ...prev, [questionIndex]: null }))
  }

  const validateAnswer = (answer) => {
    if (!answer || answer.min === '' || answer.max === '') {
      return 'Please provide both minimum and maximum values'
    }
    if (answer.min < 0 || answer.max < 0) {
      return 'Values must be positive'
    }
    if (answer.min >= answer.max) {
      return 'Minimum value must be less than maximum value'
    }
    return null
  }

  const handleSubmit = useCallback(() => {
    const currentAnswer = answers[currentQuestion]
    const error = validateAnswer(currentAnswer)
    if (error) {
      setErrors((prev) => ({ ...prev, [currentQuestion]: error }))
      return
    }
    if (currentQuestion < selectedQuestions.length - 1) {
      setCurrentQuestion((q) => q + 1)
    } else {
      navigate('/scoring', { state: { answers, questions: selectedQuestions } })
    }
  }, [answers, currentQuestion, selectedQuestions, navigate])

  const handlePrevious = () => {
    if (currentQuestion > 0) setCurrentQuestion((q) => q - 1)
  }

  // Enter advances to the next question (but not while typing would be lost —
  // number inputs commit their value on keydown, so this is safe).
  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      e.preventDefault()
      handleSubmit()
    }
  }

  if (selectedQuestions.length === 0) {
    return <div className="text-center py-8 text-gray-500 dark:text-gray-400">Loading…</div>
  }

  const answeredCount = answers.filter((a) => a !== null && a.min !== '' && a.max !== '').length
  const currentAnswer = answers[currentQuestion] || { min: '', max: '' }
  const question = selectedQuestions[currentQuestion]
  const isLast = currentQuestion === selectedQuestions.length - 1

  const inputClasses =
    'w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-colors border-gray-300 bg-white text-gray-900 placeholder-gray-500 dark:border-gray-600 dark:bg-gray-700 dark:text-white dark:placeholder-gray-400'

  return (
    <div className="max-w-4xl mx-auto px-4 animate-fade-in">
      <div className="rounded-2xl shadow-xl p-6 sm:p-8 transition-colors duration-200 bg-white border border-gray-200 dark:bg-gray-800 dark:border-gray-700">
        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
              Question {currentQuestion + 1} of {selectedQuestions.length}
            </span>
            <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
              {answeredCount}/{selectedQuestions.length} answered
            </span>
          </div>
          <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
            <div
              className="bg-indigo-600 h-2 rounded-full transition-all duration-300"
              style={{ width: `${((currentQuestion + 1) / selectedQuestions.length) * 100}%` }}
            />
          </div>
        </div>

        {/* Question */}
        <div className="mb-8">
          <div className="mb-4">
            <h2 className="text-2xl font-bold mb-3 text-gray-900 dark:text-white">
              {question.question}
            </h2>
            <div className="flex flex-wrap gap-2">
              <span className="px-2 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300">
                {question.category}
              </span>
              <span
                className={`px-2 py-1 rounded-full text-xs font-medium capitalize ${
                  question.difficulty === 'easy'
                    ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300'
                    : question.difficulty === 'medium'
                    ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-300'
                    : 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-300'
                }`}
              >
                {question.difficulty}
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium mb-2 text-gray-700 dark:text-gray-300">
                Minimum Value
              </label>
              <input
                type="number"
                inputMode="decimal"
                value={currentAnswer.min}
                onChange={(e) => handleAnswerChange(currentQuestion, 'min', e.target.value)}
                onKeyDown={handleKeyDown}
                className={inputClasses}
                placeholder="Enter minimum value"
                autoFocus
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2 text-gray-700 dark:text-gray-300">
                Maximum Value
              </label>
              <input
                type="number"
                inputMode="decimal"
                value={currentAnswer.max}
                onChange={(e) => handleAnswerChange(currentQuestion, 'max', e.target.value)}
                onKeyDown={handleKeyDown}
                className={inputClasses}
                placeholder="Enter maximum value"
              />
            </div>
          </div>

          {errors[currentQuestion] && (
            <div className="mt-3 text-red-600 dark:text-red-400 text-sm">
              {errors[currentQuestion]}
            </div>
          )}
        </div>

        {/* Navigation Buttons */}
        <div className="flex justify-between">
          <button
            onClick={handlePrevious}
            disabled={currentQuestion === 0}
            className="px-6 py-2 border rounded-md transition-colors disabled:opacity-50 disabled:cursor-not-allowed border-gray-300 text-gray-700 hover:bg-gray-50 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-700"
          >
            Previous
          </button>
          <button
            onClick={handleSubmit}
            className="px-6 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-colors"
          >
            {isLast ? 'Finish Game' : 'Next Question'}
          </button>
        </div>

        {/* Question Navigation */}
        <div className="mt-8">
          <div className="flex flex-wrap gap-2">
            {selectedQuestions.map((_, index) => {
              const isAnswered =
                answers[index] && answers[index].min !== '' && answers[index].max !== ''
              return (
                <button
                  key={index}
                  onClick={() => setCurrentQuestion(index)}
                  aria-label={`Go to question ${index + 1}`}
                  aria-current={index === currentQuestion}
                  className={`w-10 h-10 rounded-full text-sm font-medium transition-colors ${
                    index === currentQuestion
                      ? 'bg-indigo-600 text-white'
                      : isAnswered
                      ? 'bg-green-100 text-green-800 hover:bg-green-200 dark:bg-green-900/30 dark:text-green-300 dark:hover:bg-green-900/50'
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200 dark:bg-gray-700 dark:text-gray-300 dark:hover:bg-gray-600'
                  }`}
                >
                  {index + 1}
                </button>
              )
            })}
          </div>
        </div>
      </div>
    </div>
  )
}

export default GamePage
