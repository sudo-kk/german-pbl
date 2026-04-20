import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Play, BookOpen } from 'lucide-react';
import { useQuiz } from '../context/QuizContext';
import Navbar from '../components/Navbar';
import './Landing.css';

export default function Landing() {
  const navigate = useNavigate();
  const { startQuiz, questions } = useQuiz();
  const [questionCount, setQuestionCount] = useState('All');

  const handleStart = () => {
    startQuiz(questionCount);
    navigate('/quiz');
  };

  return (
    <div className="landing">
      <Navbar />
      <section className="hero">
        <div className="hero__bg" />
        <div className="hero__overlay" />
        <div className="hero__content">
          <div className="hero__badge animate-fade">
            <span className="hero__badge-dot" />
            <span>CULTURE & SOCIETY</span>
          </div>
          <h1 className="hero__title animate-fade-delay-1">
            Migration &<br />Multiculturalism
          </h1>
          <p className="hero__sub animate-fade-delay-2">
            Explore the profound impact of immigration on German society,
            language, and identity through an interactive quiz experience.
          </p>
          <div className="hero__cta animate-fade-delay-3">
            <div className="question-select-wrapper">
              <select 
                value={questionCount} 
                onChange={(e) => setQuestionCount(e.target.value === 'All' ? 'All' : Number(e.target.value))}
                className="question-select"
              >
                <option value="5">5 Questions</option>
                <option value="10">10 Questions</option>
                <option value="15">15 Questions</option>
                <option value="All">All Questions</option>
              </select>
            </div>
            <button className="btn btn--gold btn--lg" onClick={handleStart}>
              <Play size={18} />
              <span>Begin Quiz</span>
            </button>
            <button className="btn btn--ghost btn--lg" onClick={() => navigate('/learn')}>
              <BookOpen size={18} />
              <span>Learn More</span>
            </button>
          </div>
        </div>
        <div className="hero__stats animate-fade-delay-4">
          <div className="hero__stat">
            <span className="hero__stat-num">{questions.length}</span>
            <span className="hero__stat-label">QUESTIONS AVAILABLE</span>
          </div>
          <div className="hero__stat-divider" />
          <div className="hero__stat">
            <span className="hero__stat-num">4</span>
            <span className="hero__stat-label">CATEGORIES</span>
          </div>
          <div className="hero__stat-divider" />
          <div className="hero__stat">
            <span className="hero__stat-num">~1 min</span>
            <span className="hero__stat-label">PER QUESTION</span>
          </div>
        </div>
      </section>
    </div>
  );
}
