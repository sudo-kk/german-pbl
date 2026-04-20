import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Shield, LayoutDashboard, MessageCircle, Upload, Users, BarChart3, Settings,
  Plus, Search, Pencil, Trash2, FileText, Target, Tag, X, Check
} from 'lucide-react';
import { useQuiz } from '../context/QuizContext';
import './Admin.css';

const NAV_ITEMS = [
  { icon: LayoutDashboard, label: 'Dashboard', id: 'dashboard' },
  { icon: MessageCircle, label: 'Questions', id: 'questions' },
  { icon: Upload, label: 'Upload CSV', id: 'upload' },
  { icon: Users, label: 'Users & Scores', id: 'users' },
  { icon: BarChart3, label: 'Analytics', id: 'analytics' },
  { icon: Settings, label: 'Settings', id: 'settings' },
];

const CATEGORIES = ['Migration History', 'Language & Identity', 'Society & Politics', 'Demographics', 'Culture & Arts'];
const DIFFICULTIES = ['Easy', 'Medium', 'Hard'];

export default function Admin() {
  const { questions, addQuestion, deleteQuestion, updateQuestion } = useQuiz();
  const [activeNav, setActiveNav] = useState('dashboard');
  const [search, setSearch] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [editId, setEditId] = useState(null);
  const [form, setForm] = useState({
    question: '', options: ['', '', '', ''], correct: 0,
    category: CATEGORIES[0], difficulty: 'Medium', hint: ''
  });

  const filtered = questions.filter(q =>
    q.question.toLowerCase().includes(search.toLowerCase()) ||
    q.category.toLowerCase().includes(search.toLowerCase())
  );

  const stats = {
    total: questions.length,
    categories: [...new Set(questions.map(q => q.category))].length,
    easy: questions.filter(q => q.difficulty === 'Easy').length,
    hard: questions.filter(q => q.difficulty === 'Hard').length,
  };

  const openAdd = () => {
    setEditId(null);
    setForm({ question: '', options: ['', '', '', ''], correct: 0, category: CATEGORIES[0], difficulty: 'Medium', hint: '' });
    setShowModal(true);
  };

  const openEdit = (q) => {
    setEditId(q.id);
    setForm({ question: q.question, options: [...q.options], correct: q.correct, category: q.category, difficulty: q.difficulty, hint: q.hint || '' });
    setShowModal(true);
  };

  const handleSave = () => {
    if (!form.question.trim() || form.options.some(o => !o.trim())) return;
    if (editId) {
      updateQuestion(editId, form);
    } else {
      addQuestion(form);
    }
    setShowModal(false);
  };

  const handleCSV = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      const lines = ev.target.result.split('\n').filter(l => l.trim());
      lines.slice(1).forEach(line => {
        const parts = line.split(',').map(s => s.trim().replace(/^"|"$/g, ''));
        if (parts.length >= 7) {
          addQuestion({
            question: parts[0],
            options: [parts[1], parts[2], parts[3], parts[4]],
            correct: parseInt(parts[5]) || 0,
            category: parts[6] || 'General',
            difficulty: parts[7] || 'Medium',
            hint: parts[8] || ''
          });
        }
      });
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  return (
    <div className="admin-page">
      {/* Sidebar */}
      <aside className="admin-sidebar">
        <Link to="/" className="admin-sidebar__logo">
          <Shield size={24} className="admin-sidebar__logo-icon" />
          <span>KULTURQUIZ</span>
        </Link>
        <span className="admin-sidebar__sub">ADMIN PANEL</span>

        <nav className="admin-nav">
          {NAV_ITEMS.map(item => (
            <button
              key={item.id}
              className={`admin-nav__item ${activeNav === item.id ? 'admin-nav__item--active' : ''}`}
              onClick={() => setActiveNav(item.id)}
            >
              <item.icon size={18} />
              <span>{item.label}</span>
            </button>
          ))}
        </nav>

        <div className="admin-sidebar__bottom">
          <Link to="/" className="admin-sidebar__back">← Back to Quiz</Link>
        </div>
      </aside>

      {/* Main */}
      <main className="admin-main">
        <div className="admin-topbar">
          <div>
            <h1>Dashboard</h1>
            <p>Manage your quiz questions and monitor performance</p>
          </div>
          <div className="admin-topbar__actions">
            <button className="btn btn--gold" onClick={openAdd}>
              <Plus size={16} /><span>Add Question</span>
            </button>
            <label className="btn btn--ghost admin-upload-btn">
              <Upload size={16} /><span>Import CSV</span>
              <input type="file" accept=".csv" onChange={handleCSV} hidden />
            </label>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="admin-stats">
          <div className="admin-stat-card">
            <div className="admin-stat-card__top">
              <span>Total Questions</span><FileText size={18} className="admin-stat-icon" />
            </div>
            <span className="admin-stat-card__num">{stats.total}</span>
            <span className="admin-stat-card__change positive">+{Math.min(stats.total, 12)} this week</span>
          </div>
          <div className="admin-stat-card">
            <div className="admin-stat-card__top">
              <span>Quiz Attempts</span><Users size={18} className="admin-stat-icon" />
            </div>
            <span className="admin-stat-card__num">1,283</span>
            <span className="admin-stat-card__change positive">+89 this week</span>
          </div>
          <div className="admin-stat-card">
            <div className="admin-stat-card__top">
              <span>Avg. Score</span><Target size={18} className="admin-stat-icon" />
            </div>
            <span className="admin-stat-card__num">68%</span>
            <span className="admin-stat-card__change positive">+3% improvement</span>
          </div>
          <div className="admin-stat-card">
            <div className="admin-stat-card__top">
              <span>Categories</span><Tag size={18} className="admin-stat-icon" />
            </div>
            <span className="admin-stat-card__num">{stats.categories}</span>
            <span className="admin-stat-card__change">All active</span>
          </div>
        </div>

        {/* Table */}
        <div className="admin-table-wrapper">
          <div className="admin-table__header">
            <h3>Recent Questions</h3>
            <div className="admin-search">
              <Search size={14} />
              <input placeholder="Search questions..." value={search} onChange={e => setSearch(e.target.value)} />
            </div>
          </div>

          <table className="admin-table">
            <thead>
              <tr>
                <th>Question</th>
                <th>Category</th>
                <th>Difficulty</th>
                <th>Options</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((q, i) => (
                <tr key={q.id} className={i % 2 === 0 ? 'row--alt' : ''}>
                  <td className="td-question">{q.question}</td>
                  <td><span className="table-badge table-badge--cat">{q.category}</span></td>
                  <td><span className={`table-badge table-badge--${q.difficulty.toLowerCase()}`}>{q.difficulty}</span></td>
                  <td className="td-options">{q.options.length} options</td>
                  <td className="td-actions">
                    <button className="action-btn action-btn--edit" onClick={() => openEdit(q)} title="Edit">
                      <Pencil size={15} />
                    </button>
                    <button className="action-btn action-btn--delete" onClick={() => deleteQuestion(q.id)} title="Delete">
                      <Trash2 size={15} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {filtered.length === 0 && (
            <div className="admin-table__empty">No questions found matching "{search}"</div>
          )}
        </div>
      </main>

      {/* Modal */}
      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <div className="modal__header">
              <h2>{editId ? 'Edit Question' : 'Add New Question'}</h2>
              <button onClick={() => setShowModal(false)} className="modal__close"><X size={20} /></button>
            </div>
            <div className="modal__body">
              <div className="form-group">
                <label>Question</label>
                <textarea rows={3} value={form.question} onChange={e => setForm(p => ({ ...p, question: e.target.value }))} placeholder="Enter your question..." />
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>Category</label>
                  <select value={form.category} onChange={e => setForm(p => ({ ...p, category: e.target.value }))}>
                    {CATEGORIES.map(c => <option key={c}>{c}</option>)}
                  </select>
                </div>
                <div className="form-group">
                  <label>Difficulty</label>
                  <select value={form.difficulty} onChange={e => setForm(p => ({ ...p, difficulty: e.target.value }))}>
                    {DIFFICULTIES.map(d => <option key={d}>{d}</option>)}
                  </select>
                </div>
              </div>
              {form.options.map((opt, i) => (
                <div className="form-group form-option" key={i}>
                  <label>
                    Option {String.fromCharCode(65 + i)}
                    {form.correct === i && <Check size={14} className="correct-mark" />}
                  </label>
                  <div className="form-option__row">
                    <input value={opt} onChange={e => {
                      const opts = [...form.options]; opts[i] = e.target.value;
                      setForm(p => ({ ...p, options: opts }));
                    }} placeholder={`Option ${String.fromCharCode(65 + i)}`} />
                    <button
                      className={`correct-toggle ${form.correct === i ? 'correct-toggle--active' : ''}`}
                      onClick={() => setForm(p => ({ ...p, correct: i }))}
                      title="Mark as correct"
                    >
                      <Check size={14} />
                    </button>
                  </div>
                </div>
              ))}
              <div className="form-group">
                <label>Hint (optional)</label>
                <input value={form.hint} onChange={e => setForm(p => ({ ...p, hint: e.target.value }))} placeholder="Add a helpful hint..." />
              </div>
            </div>
            <div className="modal__footer">
              <button className="btn btn--ghost" onClick={() => setShowModal(false)}>Cancel</button>
              <button className="btn btn--gold" onClick={handleSave}>
                {editId ? 'Save Changes' : 'Add Question'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
