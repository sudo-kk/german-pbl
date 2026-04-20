import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Landing from './pages/Landing';
import Quiz from './pages/Quiz';
import Results from './pages/Results';
import Admin from './pages/Admin';
import Learn from './pages/Learn';
import Article from './pages/Article';
import { QuizProvider } from './context/QuizContext';

export default function App() {
  return (
    <QuizProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/quiz" element={<Quiz />} />
          <Route path="/results" element={<Results />} />
          <Route path="/admin" element={<Admin />} />
          <Route path="/learn" element={<Learn />} />
          <Route path="/learn/:id" element={<Article />} />
        </Routes>
      </BrowserRouter>
    </QuizProvider>
  );
}
