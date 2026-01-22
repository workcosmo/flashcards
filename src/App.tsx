import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import HomePage from './pages/HomePage';
import CategorySelectionPage from './pages/CategorySelectionPage';
import StudyPage from './pages/StudyPage';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/study-categories" element={<CategorySelectionPage />} />
        <Route path="/study/:category" element={<StudyPage />} />
      </Routes>
    </Router>
  );
}

export default App;
