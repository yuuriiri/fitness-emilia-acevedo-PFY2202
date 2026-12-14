export const REST_URL = 'http://localhost:3001';
export const GRAPHQL_URL = 'http://localhost:4000/graphql';

const DETAIL_QUERY = `
  query WorkoutDetail($id: ID!) {
    workoutDetail(id: $id) {
      id
      caloriesBurned
      exercises {
        name
        sets
        reps
      }
    }
  }
`;

export async function getWorkouts() {
  const response = await fetch(`${REST_URL}/workouts`);
  if (!response.ok) {
    throw new Error('No se pudieron cargar los entrenamientos');
  }
  return response.json();
}

export async function getWorkout(id) {
  const response = await fetch(`${REST_URL}/workouts/${id}`);
  if (!response.ok) {
    throw new Error('No se encontró el entrenamiento');
  }
  return response.json();
}

export async function getWorkoutDetail(id) {
  const response = await fetch(GRAPHQL_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ query: DETAIL_QUERY, variables: { id } }),
  });

  if (!response.ok) {
    throw new Error('No se pudo cargar el detalle del entrenamiento');
  }

  const { data, errors } = await response.json();

  if (errors?.length) {
    throw new Error(errors[0].message);
  }

  return data.workoutDetail;
}