import questionsData from './questions.json'

export const { questions, categories, difficulties } = questionsData

// Utility functions for question management
export function getQuestionsByCategory(category) {
  return questions.filter(q => q.category === category)
}

export function getQuestionsByDifficulty(difficulty) {
  return questions.filter(q => q.difficulty === difficulty)
}

export function getRandomQuestions(count = 10) {
  const shuffled = [...questions].sort(() => 0.5 - Math.random())
  return shuffled.slice(0, count)
}

export function getQuestionsByCategoryAndDifficulty(category, difficulty, count = 10) {
  const filtered = questions.filter(q => 
    q.category === category && q.difficulty === difficulty
  )
  const shuffled = [...filtered].sort(() => 0.5 - Math.random())
  return shuffled.slice(0, count)
}

// Get original 10 questions for backward compatibility
export const originalQuestions = questions.slice(0, 10)
