import { Link } from 'react-router-dom';
import { Clock, ArrowRight, BookOpen } from 'lucide-react';
import { articles } from '../data/articles';
import Navbar from '../components/Navbar';
import './Learn.css';

export default function Learn() {
  const featured = articles.find(a => a.featured);
  const rest = articles.filter(a => !a.featured);

  return (
    <div className="learn-page">
      <Navbar />

      {/* Hero */}
      <header className="learn-hero">
        <div className="learn-hero__bg" />
        <div className="learn-hero__overlay" />
        <div className="learn-hero__content animate-fade">
          <div className="learn-hero__badge">
            <BookOpen size={14} />
            <span>EDITORIAL</span>
          </div>
          <h1>The Migration Files</h1>
          <p>Deep dives into the history, language, and politics of immigration in Germany. Read these articles to master the quiz.</p>
        </div>
      </header>

      {/* Featured Article */}
      {featured && (
        <section className="learn-featured animate-fade-delay-1">
          <Link to={`/learn/${featured.id}`} className="featured-card">
            <div className="featured-card__img">
              <img src={featured.image} alt={featured.title} />
              <div className="featured-card__img-overlay" />
            </div>
            <div className="featured-card__body">
              <span className="featured-card__cat">{featured.category}</span>
              <h2 className="featured-card__title">{featured.title}</h2>
              <p className="featured-card__excerpt">{featured.excerpt}</p>
              <div className="featured-card__meta">
                <span className="featured-card__time"><Clock size={14} />{featured.readTime}</span>
                <span className="featured-card__date">{featured.date}</span>
              </div>
              <span className="featured-card__cta">
                Read Article <ArrowRight size={16} />
              </span>
            </div>
          </Link>
        </section>
      )}

      {/* Article Grid */}
      <section className="learn-grid">
        <h2 className="learn-grid__title">More Articles</h2>
        <div className="learn-grid__cards">
          {rest.map((article, i) => (
            <Link
              key={article.id}
              to={`/learn/${article.id}`}
              className="article-card animate-fade"
              style={{ animationDelay: `${0.15 + i * 0.1}s` }}
            >
              <div className="article-card__img">
                <img src={article.image} alt={article.title} />
                <div className="article-card__img-overlay" />
              </div>
              <div className="article-card__body">
                <span className="article-card__cat">{article.category}</span>
                <h3 className="article-card__title">{article.title}</h3>
                <p className="article-card__excerpt">{article.excerpt}</p>
                <div className="article-card__meta">
                  <span><Clock size={13} />{article.readTime}</span>
                  <span>{article.date}</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="learn-cta animate-fade">
        <div className="learn-cta__content">
          <h2>Ready to Test Your Knowledge?</h2>
          <p>You've read the articles — now see how much you've absorbed.</p>
          <Link to="/" className="btn btn--gold btn--lg">Take the Quiz</Link>
        </div>
      </section>
    </div>
  );
}
