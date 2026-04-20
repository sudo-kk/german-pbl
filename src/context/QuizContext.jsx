import { createContext, useContext, useState, useCallback } from 'react';
import { defaultQuestions } from '../data/questions';

const QuizContext = createContext();

export function QuizProvider({ children }) {
  const [questions, setQuestions] = useState(defaultQuestions);
  const [activeQuestions, setActiveQuestions] = useState([]);
  const [answers, setAnswers] = useState({});
  const [currentQ, setCurrentQ] = useState(0);
  const [quizStarted, setQuizStarted] = useState(false);
  const [quizFinished, setQuizFinished] = useState(false);
  const [timeLeft, setTimeLeft] = useState(15 * 60);

  const selectAnswer = useCallback((qIndex, optIndex) => {
    setAnswers(prev => ({ ...prev, [qIndex]: optIndex }));
  }, []);

  const nextQuestion = useCallback(() => {
    if (currentQ < activeQuestions.length - 1) setCurrentQ(p => p + 1);
    else setQuizFinished(true);
  }, [currentQ, activeQuestions.length]);

  const prevQuestion = useCallback(() => {
    if (currentQ > 0) setCurrentQ(p => p - 1);
  }, [currentQ]);

  const startQuiz = useCallback((count = 'All') => {
    let selected = [...questions];
    if (count !== 'All' && count < questions.length) {
      selected = selected.sort(() => 0.5 - Math.random()).slice(0, count);
    }
    setActiveQuestions(selected);
    setAnswers({});
    setCurrentQ(0);
    setQuizStarted(true);
    setQuizFinished(false);
    const time = count === 'All' ? questions.length : count;
    setTimeLeft(time * 60); // 1 minute per question
  }, [questions]);

  const resetQuiz = useCallback(() => {
    setAnswers({});
    setCurrentQ(0);
    setQuizStarted(false);
    setQuizFinished(false);
    setTimeLeft(15 * 60);
  }, []);

  const addQuestion = useCallback((q) => {
    setQuestions(prev => [...prev, { ...q, id: Date.now() }]);
  }, []);

  const deleteQuestion = useCallback((id) => {
    setQuestions(prev => prev.filter(q => q.id !== id));
  }, []);

  const updateQuestion = useCallback((id, data) => {
    setQuestions(prev => prev.map(q => q.id === id ? { ...q, ...data } : q));
  }, []);

  const getResults = useCallback(() => {
    let correct = 0, wrong = 0, skipped = 0;
    activeQuestions.forEach((q, i) => {
      if (answers[i] === undefined) skipped++;
      else if (answers[i] === q.correct) correct++;
      else wrong++;
    });
    return { correct, wrong, skipped, total: activeQuestions.length, percentage: Math.round((correct / activeQuestions.length) * 100) || 0 };
  }, [activeQuestions, answers]);

  const getGrade = useCallback((pct) => {
    if (pct >= 90) return { title: 'Meisterkenner', subtitle: 'Master Expert', color: '#C4A24F' };
    if (pct >= 70) return { title: 'Kulturkenner', subtitle: 'Culture Expert', color: '#4A7D4F' };
    if (pct >= 50) return { title: 'Entdecker', subtitle: 'Explorer', color: '#7D6B3D' };
    return { title: 'Anfänger', subtitle: 'Beginner', color: '#B94444' };
  }, []);

  return (
    <QuizContext.Provider value={{
      questions, activeQuestions, answers, currentQ, quizStarted, quizFinished, timeLeft,
      setTimeLeft, selectAnswer, nextQuestion, prevQuestion, startQuiz,
      resetQuiz, addQuestion, deleteQuestion, updateQuestion, getResults, getGrade
    }}>
      {children}
    </QuizContext.Provider>
  );
}

export const useQuiz = () => useContext(QuizContext);
