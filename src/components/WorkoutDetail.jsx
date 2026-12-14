import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getWorkout, getWorkoutDetail } from '../services/workoutService';

export default function WorkoutDetail({ id }) {
  const [workout, setWorkout] = useState(null);
  const [detail, setDetail] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    let active = true;

    Promise.all([getWorkout(id), getWorkoutDetail(id)])
      .then(([workoutData, detailData]) => {
        if (!detailData) {
          throw new Error('El entrenamiento no tiene detalle disponible');
        }
        if (active) {
          setWorkout(workoutData);
          setDetail(detailData);
        }
      })
      .catch((err) => {
        if (active) setError(err.message);
      });

    return () => {
      active = false;
    };
  }, [id]);

  if (error) {
    return (
      <div>
        <p role="alert">{error}</p>
        <Link to="/">Volver a la lista</Link>
      </div>
    );
  }

  if (!workout || !detail) {
    return <p role="status">Cargando detalle...</p>;
  }

  return (
    <article className="workout-detail" data-cy="workout-detail">
      <Link to="/">Volver a la lista</Link>

      <h2>{workout.title}</h2>
      <p>
        Categoría: <span className={`badge badge-${workout.category}`}>{workout.category}</span>
      </p>
      <p>Duración: {workout.duration} min</p>
      <p>Calorías quemadas: {detail.caloriesBurned} kcal</p>

      <h3>Ejercicios</h3>
      <ul>
        {detail.exercises.map((exercise) => (
          <li key={exercise.name} data-cy="exercise-item">
            <strong>{exercise.name}</strong>: {exercise.sets} series × {exercise.reps} repeticiones
          </li>
        ))}
      </ul>
    </article>
  );
}