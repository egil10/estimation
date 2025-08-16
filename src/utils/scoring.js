export function calculateScore(answers, questions) {
  let goodIntervals = 0;
  
  // Count good intervals (intervals that contain the true answer)
  questions.forEach((question, index) => {
    const answer = answers[index];
    if (answer && answer.min <= question.answer && question.answer <= answer.max) {
      goodIntervals++;
    }
  });
  
  // Calculate score using the Estimathon formula
  let score = 0;
  
  questions.forEach((question, index) => {
    const answer = answers[index];
    if (answer && answer.min <= question.answer && question.answer <= answer.max) {
      // Good interval: add floor(max/min) to score
      const ratio = Math.floor(answer.max / answer.min);
      score += ratio;
    }
  });
  
  // Apply the final formula: (10 + sum of good intervals) * 2^(13 - # of good intervals)
  const finalScore = (10 + score) * Math.pow(2, 13 - goodIntervals);
  
  return {
    score: Math.round(finalScore),
    goodIntervals,
    totalQuestions: questions.length
  };
}

export function checkAnswer(answer, correctAnswer) {
  if (!answer || answer.min === undefined || answer.max === undefined) {
    return { isCorrect: false, message: "No answer provided" };
  }
  
  if (answer.min > answer.max) {
    return { isCorrect: false, message: "Min value cannot be greater than max value" };
  }
  
  const isCorrect = answer.min <= correctAnswer && correctAnswer <= answer.max;
  return {
    isCorrect,
    message: isCorrect ? "Good interval!" : "Missed the mark"
  };
}
