import { useEffect, useState } from 'react';
import { getWorkouts } from '../services/workoutService';
import WorkoutCard from './WorkoutCard';

export default function WorkoutList() {
  const [workouts, setWorkouts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [category, setCategory] = useState('todas');

  useEffect(() => {
    let active = true;

    getWorkouts()
      .then((data) => {
        if (active) setWorkouts(data);
      })
      .catch((err) => {
        if (active) setError(err.message);
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  if (loading) {
    return <p role="status">Cargando entrenamientos...</p>;
  }

  if (error) {
    return <p role="alert">{error}</p>;
  }

  const categories = ['todas', ...new Set(workouts.map((w) => w.category))];
  const visible =
    category === 'todas' ? workouts : workouts.filter((w) => w.category === category);

  return (
    <section>
      <label htmlFor="category-filter">Categoría</label>
      <select
        id="category-filter"
        value={category}
        onChange={(e) => setCategory(e.target.value)}
      >
        {categories.map((c) => (
          <option key={c} value={c}>
            {c}
          </option>
        ))}
      </select>

      <div className="workout-grid">
        {visible.map((workout) => (
          <WorkoutCard key={workout.id} workout={workout} />
        ))}
      </div>
    </section>
  );
}