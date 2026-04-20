import { useEffect, useCallback } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Timer, X, ArrowLeft, ArrowRight, Lightbulb, CheckCircle } from 'lucide-react';
import { useQuiz } from '../context/QuizContext';
import './Quiz.css';

export default function Quiz() {
  const navigate = useNavigate();
  const {
    activeQuestions, answers, currentQ, quizStarted, quizFinished,
    timeLeft, setTimeLeft, selectAnswer, nextQuestion, prevQuestion
  } = useQuiz();

  useEffect(() => {
    if (!quizStarted) { navigate('/'); return; }
    if (quizFinished) { navigate('/results'); return; }
  }, [quizStarted, quizFinished, navigate]);

  useEffect(() => {
    if (!quizStarted || quizFinished) return;
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) { clearInterval(timer); navigate('/results'); return 0; }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [quizStarted, quizFinished, setTimeLeft, navigate]);

  const formatTime = useCallback((s) => {
    const m = Math.floor(s / 60);
    return `${m}:${String(s % 60).padStart(2, '0')}`;
  }, []);

  if (!quizStarted) return null;

  const q = activeQuestions[currentQ];
  const selected = answers[currentQ];
  const progress = ((currentQ + 1) / activeQuestions.length) * 100;

  return (
    <div className="quiz-page">
      {/* Quiz Navbar */}
      <nav className="quiz-nav">
        <Link to="/" className="quiz-nav__logo">KULTURQUIZ</Link>
        <div className="quiz-nav__timer">
          <Timer size={18} className="quiz-nav__timer-icon" />
          <span className={timeLeft < 60 ? 'timer--danger' : ''}>{formatTime(timeLeft)}</span>
        </div>
        <Link to="/" className="quiz-nav__exit">
          <X size={14} />
          <span>Exit Quiz</span>
        </Link>
      </nav>

      {/* Progress */}
      <div className="quiz-progress">
        <div className="quiz-progress__info">
          <span className="quiz-progress__label">Question {currentQ + 1} of {activeQuestions.length}</span>
          <span className="quiz-progress__cat">{q.category}</span>
        </div>
        <div className="quiz-progress__track">
          <div className="quiz-progress__fill" style={{ width: `${progress}%` }} />
        </div>
      </div>

      {/* Main Body */}
      <div className="quiz-body">
        {/* Left: Question */}
        <div className="quiz-question animate-fade">
          <div className="quiz-question__badges">
            <span className="badge badge--gold-solid">Q{currentQ + 1}</span>
            <span className={`badge badge--diff badge--${q.difficulty.toLowerCase()}`}>{q.difficulty}</span>
          </div>
          <h2 className="quiz-question__text">{q.question}</h2>
          <div className="quiz-hint">
            <Lightbulb size={20} className="quiz-hint__icon" />
            <p>{q.hint}</p>
          </div>

          {/* Question dots */}
          <div className="quiz-dots">
            {activeQuestions.map((_, i) => (
              <button
                key={i}
                className={`quiz-dot ${i === currentQ ? 'quiz-dot--active' : ''} ${answers[i] !== undefined ? 'quiz-dot--answered' : ''}`}
                onClick={() => {/* Could allow navigation */}}
                title={`Question ${i + 1}`}
              />
            ))}
          </div>
        </div>

        {/* Right: Answers */}
        <div className="quiz-answers">
          {q.options.map((opt, i) => {
            const letter = String.fromCharCode(65 + i);
            const isSelected = selected === i;
            return (
              <button
                key={i}
                className={`answer-card ${isSelected ? 'answer-card--selected' : ''}`}
                onClick={() => selectAnswer(currentQ, i)}
                style={{ animationDelay: `${i * 0.08}s` }}
              >
                <span className={`answer-card__letter ${isSelected ? 'answer-card__letter--selected' : ''}`}>
                  {letter}
                </span>
                <span className="answer-card__text">{opt}</span>
                {isSelected && <CheckCircle size={22} className="answer-card__check" />}
              </button>
            );
          })}

          {/* Navigation */}
          <div className="quiz-nav-btns">
            <button
              className="btn btn--ghost"
              onClick={prevQuestion}
              disabled={currentQ === 0}
            >
              <ArrowLeft size={16} />
              <span>Previous</span>
            </button>
            <button className="btn btn--gold" onClick={nextQuestion}>
              <span>{currentQ === activeQuestions.length - 1 ? 'Finish Quiz' : 'Confirm & Next'}</span>
              <ArrowRight size={16} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
