import { useParams, Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, Clock, ArrowRight, BookOpen } from 'lucide-react';
import { articles } from '../data/articles';
import './Article.css';

export default function Article() {
  const { id } = useParams();
  const navigate = useNavigate();
  const article = articles.find(a => a.id === id);

  if (!article) {
    return (
      <div className="article-404">
        <h1>Article Not Found</h1>
        <Link to="/learn" className="btn btn--gold">Back to Articles</Link>
      </div>
    );
  }

  const currentIndex = articles.findIndex(a => a.id === id);
  const nextArticle = articles[(currentIndex + 1) % articles.length];

  return (
    <div className="article-page">
      {/* Nav */}
      <nav className="article-nav">
        <button className="article-nav__back" onClick={() => navigate('/learn')}>
          <ArrowLeft size={18} />
          <span>Back to Articles</span>
        </button>
        <span className="article-nav__logo">KULTURQUIZ</span>
        <Link to="/" className="article-nav__quiz btn btn--gold btn--sm">
          Take the Quiz
        </Link>
      </nav>

      {/* Hero */}
      <header className="article-hero">
        <img src={article.image} alt={article.title} className="article-hero__img" />
        <div className="article-hero__overlay" />
        <div className="article-hero__content animate-fade">
          <span className="article-hero__cat">{article.category}</span>
          <h1 className="article-hero__title">{article.title}</h1>
          <div className="article-hero__meta">
            <span><Clock size={14} /> {article.readTime}</span>
            <span className="article-hero__dot">·</span>
            <span>{article.date}</span>
          </div>
        </div>
      </header>

      {/* Body */}
      <article className="article-body">
        <div className="article-content">
          {article.content.map((block, i) => {
            switch (block.type) {
              case 'intro':
                return (
                  <p key={i} className="article-intro animate-fade" style={{ animationDelay: '0.1s' }}>
                    {block.text}
                  </p>
                );
              case 'heading':
                return <h2 key={i} className="article-h2">{block.text}</h2>;
              case 'paragraph':
                return <p key={i} className="article-p">{block.text}</p>;
              case 'highlight':
                return (
                  <blockquote key={i} className="article-highlight">
                    <div className="article-highlight__bar" />
                    <p>{block.text}</p>
                  </blockquote>
                );
              default:
                return null;
            }
          })}
        </div>

        {/* Sidebar */}
        <aside className="article-sidebar">
          <div className="sidebar-card sidebar-card--quiz">
            <BookOpen size={24} className="sidebar-card__icon" />
            <h4>Ready to Test?</h4>
            <p>This article covers key topics from the quiz. Put your knowledge to the test!</p>
            <Link to="/" className="btn btn--gold btn--sm" style={{ width: '100%', justifyContent: 'center' }}>
              Take the Quiz
            </Link>
          </div>

          <div className="sidebar-card">
            <h4>Key Terms</h4>
            <div className="sidebar-terms">
              {getKeyTerms(article.id).map((term, i) => (
                <span key={i} className="sidebar-term">{term}</span>
              ))}
            </div>
          </div>
        </aside>
      </article>

      {/* Next Article */}
      <section className="article-next">
        <span className="article-next__label">NEXT ARTICLE</span>
        <Link to={`/learn/${nextArticle.id}`} className="article-next__card">
          <div>
            <span className="article-next__cat">{nextArticle.category}</span>
            <h3>{nextArticle.title}</h3>
          </div>
          <ArrowRight size={24} className="article-next__arrow" />
        </Link>
      </section>
    </div>
  );
}

function getKeyTerms(id) {
  const terms = {
    'gastarbeiter-era': ['Gastarbeiter', 'Wirtschaftswunder', 'Willkommenskultur', 'Wir schaffen das', 'Bilateral Agreements'],
    'demographics-changing-nation': ['Migrationshintergrund', 'Einwanderungsland', 'Frankfurt am Main', 'Kreuzberg', 'Zuwanderungsgesetz'],
    'language-law-identity': ['Leitkultur', 'Kiezdeutsch', 'Parallelgesellschaft', 'Integrationskurs', 'Jus Soli', 'Doppelte Staatsbürgerschaft', 'Navid Kermani']
  };
  return terms[id] || [];
}
