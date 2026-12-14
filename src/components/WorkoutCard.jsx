import { Link } from 'react-router-dom';

export default function WorkoutCard({ workout }) {
  return (
    <article className="workout-card" data-cy="workout-card">
      <span className={`badge badge-${workout.category}`}>{workout.category}</span>
      <h3>{workout.title}</h3>
      <p>{workout.duration} min</p>
      <Link to={`/workouts/${workout.id}`} aria-label={`Ver detalle de ${workout.title}`}>
        Ver detalle
      </Link>
    </article>
  );
}