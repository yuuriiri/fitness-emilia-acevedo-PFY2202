import { Routes, Route } from 'react-router-dom';
import HomePage from './pages/HomePage';
import WorkoutPage from './pages/WorkoutPage';

export default function App() {
  return (
    <main>
      <header>
        <h1>FitTrack</h1>
      </header>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/workouts/:id" element={<WorkoutPage />} />
        <Route path="*" element={<p>Página no encontrada</p>} />
      </Routes>
    </main>
  );
}