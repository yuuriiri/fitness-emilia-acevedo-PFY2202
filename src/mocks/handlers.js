import { http, graphql, HttpResponse } from 'msw';
import { REST_URL, GRAPHQL_URL } from '../services/workoutService';

export const workoutsMock = [
  { id: '1', title: 'Carrera ligera', duration: 30, category: 'cardio' },
  { id: '2', title: 'Rutina de pecho y espalda', duration: 45, category: 'fuerza' },
  { id: '3', title: 'Yoga matutino', duration: 25, category: 'flexibilidad' },
];

export const detailsMock = {
  '1': {
    caloriesBurned: 300,
    exercises: [
      { name: 'Calentamiento caminando', sets: 1, reps: 1 },
      { name: 'Trote continuo', sets: 1, reps: 1 },
    ],
  },
  '2': {
    caloriesBurned: 350,
    exercises: [
      { name: 'Press de banca', sets: 4, reps: 10 },
      { name: 'Remo con barra', sets: 4, reps: 10 },
      { name: 'Flexiones', sets: 3, reps: 15 },
    ],
  },
  '3': {
    caloriesBurned: 120,
    exercises: [{ name: 'Saludo al sol', sets: 3, reps: 5 }],
  },
};

export const handlers = [
  http.get(`${REST_URL}/workouts`, () => HttpResponse.json(workoutsMock)),

  http.get(`${REST_URL}/workouts/:id`, ({ params }) => {
    const workout = workoutsMock.find((w) => w.id === params.id);
    return workout
      ? HttpResponse.json(workout)
      : new HttpResponse(null, { status: 404 });
  }),

  graphql
    .link(GRAPHQL_URL)
    .query('WorkoutDetail', ({ variables }) => {
      const detail = detailsMock[variables.id];
      return HttpResponse.json({
        data: {
          workoutDetail: detail ? { id: variables.id, ...detail } : null,
        },
      });
    }),
];