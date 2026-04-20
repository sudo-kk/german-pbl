import { Link, useLocation } from 'react-router-dom';
import { Shield } from 'lucide-react';
import './Navbar.css';

export default function Navbar({ variant = 'default' }) {
  const location = useLocation();
  const isHome = location.pathname === '/';
  const isLearn = location.pathname.startsWith('/learn');

  return (
    <nav className={`navbar ${variant === 'dark' ? 'navbar--dark' : ''}`}>
      <Link to="/" className="navbar__logo">KULTURQUIZ</Link>
      <div className="navbar__links">
        <Link to="/" className={`navbar__link ${isHome ? 'navbar__link--active' : ''}`}>Home</Link>
        <Link to="/learn" className={`navbar__link ${isLearn ? 'navbar__link--active' : ''}`}>Learn</Link>
        <Link to="/" className="navbar__link">Leaderboard</Link>
        <Link to="/admin" className="navbar__admin-btn">
          <Shield size={15} />
          <span>Admin</span>
        </Link>
      </div>
    </nav>
  );
}
