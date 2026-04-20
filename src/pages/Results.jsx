import { useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { RotateCcw, House, Award, ChevronDown, Check, X as XIcon } from 'lucide-react';
import { useQuiz } from '../context/QuizContext';
import './Results.css';

export default function Results() {
  const navigate = useNavigate();
  const { activeQuestions, answers, quizFinished, getResults, getGrade, startQuiz, resetQuiz } = useQuiz();

  useEffect(() => {
    if (!quizFinished) navigate('/');
  }, [quizFinished, navigate]);

  if (!quizFinished) return null;

  const results = getResults();
  const grade = getGrade(results.percentage);

  const handleRetake = () => { startQuiz(activeQuestions.length); navigate('/quiz'); };
  const handleHome = () => { resetQuiz(); navigate('/'); };

  return (
    <div className="results-page">
      <nav className="results-nav">
        <span className="results-nav__logo">KULTURQUIZ</span>
        <div className="results-nav__btns">
          <button className="btn btn--gold btn--sm" onClick={handleRetake}>
            <RotateCcw size={14} /><span>Retake Quiz</span>
          </button>
          <button className="btn btn--ghost btn--sm" onClick={handleHome}>
            <House size={14} /><span>Home</span>
          </button>
        </div>
      </nav>

      <div className="results-body">
        {/* Score Column */}
        <div className="results-score-col animate-fade">
          <div className="score-card">
            <span className="score-card__title">YOUR SCORE</span>
            <div className="score-ring" style={{ '--ring-color': grade.color }}>
              <span className="score-ring__num">{results.correct}/{results.total}</span>
              <span className="score-ring__pct">{results.percentage}%</span>
            </div>
            <div className="grade-badge" style={{ background: `${grade.color}22`, color: grade.color }}>
              <Award size={18} />
              <span>{grade.title} – {grade.subtitle}</span>
            </div>
          </div>

          <div className="results-stats">
            <div className="result-stat result-stat--correct">
              <span className="result-stat__num">{results.correct}</span>
              <span className="result-stat__label">Correct</span>
            </div>
            <div className="result-stat result-stat--wrong">
              <span className="result-stat__num">{results.wrong}</span>
              <span className="result-stat__label">Wrong</span>
            </div>
            <div className="result-stat result-stat--skipped">
              <span className="result-stat__num">{results.skipped}</span>
              <span className="result-stat__label">Skipped</span>
            </div>
          </div>
        </div>

        {/* Review Column */}
        <div className="results-review-col">
          <div className="review-header">
            <h2>Question Review</h2>
          </div>

          <div className="review-list">
            {activeQuestions.map((q, i) => {
              const userAns = answers[i];
              const isCorrect = userAns === q.correct;
              const isSkipped = userAns === undefined;
              const status = isSkipped ? 'skipped' : isCorrect ? 'correct' : 'wrong';

              return (
                <div key={q.id || i} className={`review-card review-card--${status}`} style={{ animationDelay: `${i * 0.05}s` }}>
                  <div className="review-card__top">
                    <span className="review-card__num">Q{i + 1} · {q.category}</span>
                    <span className={`review-badge review-badge--${status}`}>
                      {status === 'correct' ? <><Check size={12} /> Correct</> :
                       status === 'wrong' ? <><XIcon size={12} /> Wrong</> : 'Skipped'}
                    </span>
                  </div>
                  <p className="review-card__question">{q.question}</p>
                  <p className={`review-card__answer review-card__answer--${status}`}>
                    {isSkipped
                      ? `Correct: ${q.options[q.correct]}`
                      : isCorrect
                        ? `Your answer: ${q.options[userAns]} ✓`
                        : `Your answer: ${q.options[userAns]} ✗  ·  Correct: ${q.options[q.correct]}`
                    }
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
