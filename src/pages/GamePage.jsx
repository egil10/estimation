import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useTheme } from '../context/ThemeContext'
import { questions, originalQuestions } from '../data/questions'

function GamePage() {
  const navigate = useNavigate()
  const { isDarkMode } = useTheme()
  const [selectedQuestions, setSelectedQuestions] = useState([])
  const [answers, setAnswers] = useState([])
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [errors, setErrors] = useState({})

  useEffect(() => {
    // Get selected questions from localStorage or use default
    const savedQuestions = localStorage.getItem('estimathon-selected-questions')
    const questionsToUse = savedQuestions ? JSON.parse(savedQuestions) : originalQuestions
    setSelectedQuestions(questionsToUse)
    setAnswers(Array(questionsToUse.length).fill(null))
  }, [])

  const answeredCount = answers.filter(answer => answer !== null).length

  if (selectedQuestions.length === 0) {
    return <div className="text-center py-8">Loading...</div>
  }

  const handleAnswerChange = (questionIndex, field, value) => {
    const numValue = value === '' ? '' : Number(value)
    
    setAnswers(prev => {
      const newAnswers = [...prev]
      if (!newAnswers[questionIndex]) {
        newAnswers[questionIndex] = { min: '', max: '' }
      }
      newAnswers[questionIndex] = {
        ...newAnswers[questionIndex],
        [field]: numValue
      }
      return newAnswers
    })

    // Clear error for this field
    setErrors(prev => ({
      ...prev,
      [`${questionIndex}-${field}`]: null
    }))
  }

  const validateAnswer = (answer) => {
    if (!answer || answer.min === '' || answer.max === '') {
      return 'Please provide both minimum and maximum values'
    }
    if (answer.min >= answer.max) {
      return 'Minimum value must be less than maximum value'
    }
    if (answer.min < 0 || answer.max < 0) {
      return 'Values must be positive'
    }
    return null
  }

  const handleSubmit = () => {
    const currentAnswer = answers[currentQuestion]
    const error = validateAnswer(currentAnswer)
    
    if (error) {
      setErrors(prev => ({
        ...prev,
        [currentQuestion]: error
      }))
      return
    }

    // Move to next question or finish
    if (currentQuestion < selectedQuestions.length - 1) {
      setCurrentQuestion(currentQuestion + 1)
    } else {
      // All questions answered, go to scoring
      navigate('/scoring', { state: { answers, questions: selectedQuestions } })
    }
  }

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1)
    }
  }

  const currentAnswer = answers[currentQuestion] || { min: '', max: '' }
  const question = selectedQuestions[currentQuestion]

  return (
    <div className="max-w-4xl mx-auto px-4">
      <div className={`rounded-lg shadow-xl p-8 transition-colors duration-200 ${
        isDarkMode 
          ? 'bg-gray-800 border border-gray-700' 
          : 'bg-white border border-gray-200'
      }`}>
        {/* Progress Bar */}
                  <div className="mb-8">
            <div className="flex justify-between items-center mb-2">
              <span className={`text-sm font-medium ${
                isDarkMode ? 'text-gray-300' : 'text-gray-700'
              }`}>
                Question {currentQuestion + 1} of {selectedQuestions.length}
              </span>
              <span className={`text-sm font-medium ${
                isDarkMode ? 'text-gray-300' : 'text-gray-700'
              }`}>
                {answeredCount}/{selectedQuestions.length} answered
              </span>
            </div>
                      <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
              <div 
                className="bg-indigo-600 h-2 rounded-full transition-all duration-300"
                style={{ width: `${((currentQuestion + 1) / selectedQuestions.length) * 100}%` }}
              ></div>
            </div>
        </div>

        {/* Question */}
        <div className="mb-8">
          <div className="mb-4">
            <h2 className={`text-2xl font-bold mb-2 ${
              isDarkMode ? 'text-white' : 'text-gray-900'
            }`}>
              {question.question}
            </h2>
            <div className="flex gap-2">
              <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                isDarkMode 
                  ? 'bg-blue-900/30 text-blue-300' 
                  : 'bg-blue-100 text-blue-800'
              }`}>
                {question.category}
              </span>
              <span className={`px-2 py-1 rounded-full text-xs font-medium capitalize ${
                question.difficulty === 'easy' 
                  ? isDarkMode ? 'bg-green-900/30 text-green-300' : 'bg-green-100 text-green-800'
                  : question.difficulty === 'medium'
                  ? isDarkMode ? 'bg-yellow-900/30 text-yellow-300' : 'bg-yellow-100 text-yellow-800'
                  : isDarkMode ? 'bg-red-900/30 text-red-300' : 'bg-red-100 text-red-800'
              }`}>
                {question.difficulty}
              </span>
            </div>
          </div>
          
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className={`block text-sm font-medium mb-2 ${
                  isDarkMode ? 'text-gray-300' : 'text-gray-700'
                }`}>
                  Minimum Value
                </label>
                <input
                  type="number"
                  value={currentAnswer.min}
                  onChange={(e) => handleAnswerChange(currentQuestion, 'min', e.target.value)}
                  className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent ${
                    isDarkMode 
                      ? 'border-gray-600 bg-gray-700 text-white placeholder-gray-400' 
                      : 'border-gray-300 bg-white text-gray-900 placeholder-gray-500'
                  }`}
                  placeholder="Enter minimum value"
                />
              </div>
              
              <div>
                <label className={`block text-sm font-medium mb-2 ${
                  isDarkMode ? 'text-gray-300' : 'text-gray-700'
                }`}>
                  Maximum Value
                </label>
                <input
                  type="number"
                  value={currentAnswer.max}
                  onChange={(e) => handleAnswerChange(currentQuestion, 'max', e.target.value)}
                  className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent ${
                    isDarkMode 
                      ? 'border-gray-600 bg-gray-700 text-white placeholder-gray-400' 
                      : 'border-gray-300 bg-white text-gray-900 placeholder-gray-500'
                  }`}
                  placeholder="Enter maximum value"
                />
              </div>
            </div>

          {errors[currentQuestion] && (
            <div className="mt-3 text-red-500 text-sm">
              {errors[currentQuestion]}
            </div>
          )}
        </div>

        {/* Navigation Buttons */}
        <div className="flex justify-between">
          <button
            onClick={handlePrevious}
            disabled={currentQuestion === 0}
            className="px-6 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Previous
          </button>
          
          <button
            onClick={handleSubmit}
            className="px-6 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          >
            {currentQuestion === selectedQuestions.length - 1 ? 'Finish Game' : 'Next Question'}
          </button>
        </div>

        {/* Question Navigation */}
        <div className="mt-8">
          <div className="flex flex-wrap gap-2">
            {selectedQuestions.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentQuestion(index)}
                className={`w-10 h-10 rounded-full text-sm font-medium transition-colors ${
                  index === currentQuestion
                    ? 'bg-indigo-600 text-white'
                    : answers[index]
                    ? 'bg-green-100 text-green-800 hover:bg-green-200'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                {index + 1}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default GamePage
