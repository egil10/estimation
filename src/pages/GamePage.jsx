import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { questions } from '../data/questions'

function GamePage() {
  const navigate = useNavigate()
  const [answers, setAnswers] = useState(Array(questions.length).fill(null))
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [errors, setErrors] = useState({})

  const answeredCount = answers.filter(answer => answer !== null).length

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
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1)
    } else {
      // All questions answered, go to scoring
      navigate('/scoring', { state: { answers } })
    }
  }

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1)
    }
  }

  const currentAnswer = answers[currentQuestion] || { min: '', max: '' }
  const question = questions[currentQuestion]

  return (
    <div className="max-w-4xl mx-auto px-4">
      <div className="bg-white rounded-lg shadow-xl p-8">
        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm font-medium text-gray-700">
              Question {currentQuestion + 1} of {questions.length}
            </span>
            <span className="text-sm font-medium text-gray-700">
              {answeredCount}/{questions.length} answered
            </span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div 
              className="bg-indigo-600 h-2 rounded-full transition-all duration-300"
              style={{ width: `${((currentQuestion + 1) / questions.length) * 100}%` }}
            ></div>
          </div>
        </div>

        {/* Question */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            {question.question}
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Minimum Value
              </label>
              <input
                type="number"
                value={currentAnswer.min}
                onChange={(e) => handleAnswerChange(currentQuestion, 'min', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                placeholder="Enter minimum value"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Maximum Value
              </label>
              <input
                type="number"
                value={currentAnswer.max}
                onChange={(e) => handleAnswerChange(currentQuestion, 'max', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                placeholder="Enter maximum value"
              />
            </div>
          </div>

          {errors[currentQuestion] && (
            <div className="mt-3 text-red-600 text-sm">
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
            {currentQuestion === questions.length - 1 ? 'Finish Game' : 'Next Question'}
          </button>
        </div>

        {/* Question Navigation */}
        <div className="mt-8">
          <div className="flex flex-wrap gap-2">
            {questions.map((_, index) => (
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
