import { http, graphql, HttpResponse } from 'msw';
import { server } from '../mocks/server';
import { workoutsMock, detailsMock } from '../mocks/handlers';
import {
  REST_URL,
  GRAPHQL_URL,
  getWorkouts,
  getWorkout,
  getWorkoutDetail,
} from './workoutService';

describe('workoutService', () => {
  describe('getWorkouts (REST)', () => {
    it('devuelve la lista de entrenamientos', async () => {
      await expect(getWorkouts()).resolves.toEqual(workoutsMock);
    });

    it('lanza un error si la API responde con fallo', async () => {
      server.use(
        http.get(`${REST_URL}/workouts`, () => new HttpResponse(null, { status: 500 })),
      );

      await expect(getWorkouts()).rejects.toThrow(
        'No se pudieron cargar los entrenamientos',
      );
    });
  });

  describe('getWorkout (REST)', () => {
    it('devuelve un entrenamiento por id', async () => {
      await expect(getWorkout('2')).resolves.toEqual(workoutsMock[1]);
    });

    it('lanza un error si el entrenamiento no existe', async () => {
      await expect(getWorkout('999')).rejects.toThrow('No se encontró el entrenamiento');
    });
  });

  describe('getWorkoutDetail (GraphQL)', () => {
    it('devuelve ejercicios y calorías del entrenamiento', async () => {
      await expect(getWorkoutDetail('2')).resolves.toEqual({
        id: '2',
        ...detailsMock['2'],
      });
    });

    it('devuelve null si el entrenamiento no tiene detalle', async () => {
      await expect(getWorkoutDetail('999')).resolves.toBeNull();
    });

    it('lanza un error si el servidor GraphQL responde con fallo HTTP', async () => {
      server.use(http.post(GRAPHQL_URL, () => new HttpResponse(null, { status: 500 })));

      await expect(getWorkoutDetail('2')).rejects.toThrow(
        'No se pudo cargar el detalle del entrenamiento',
      );
    });

    it('lanza el mensaje de error que devuelve GraphQL', async () => {
      server.use(
        graphql.link(GRAPHQL_URL).query('WorkoutDetail', () =>
          HttpResponse.json({ errors: [{ message: 'Error de GraphQL' }] }),
        ),
      );

      await expect(getWorkoutDetail('2')).rejects.toThrow('Error de GraphQL');
    });
  });
});