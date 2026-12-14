import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { graphql, HttpResponse } from 'msw';
import { server } from '../mocks/server';
import { GRAPHQL_URL } from '../services/workoutService';
import WorkoutDetail from './WorkoutDetail';

function renderDetail(id) {
  return render(
    <MemoryRouter>
      <WorkoutDetail id={id} />
    </MemoryRouter>,
  );
}

describe('WorkoutDetail', () => {
  it('muestra un mensaje de carga mientras llegan los datos', async () => {
    renderDetail('2');

    expect(screen.getByRole('status')).toHaveTextContent('Cargando detalle...');

    await screen.findByRole('heading', { name: 'Rutina de pecho y espalda' });
  });

  it('combina los datos de REST y de GraphQL', async () => {
    renderDetail('2');

    expect(
      await screen.findByRole('heading', { level: 2, name: 'Rutina de pecho y espalda' }),
    ).toBeInTheDocument();

    // Datos que vienen de la API REST
    expect(screen.getByText('fuerza')).toBeInTheDocument();
    expect(screen.getByText('Duración: 45 min')).toBeInTheDocument();

    // Datos que vienen de la API GraphQL
    expect(screen.getByText('Calorías quemadas: 350 kcal')).toBeInTheDocument();
    const exercises = screen.getAllByRole('listitem');
    expect(exercises).toHaveLength(3);
    expect(exercises[0]).toHaveTextContent('Press de banca: 4 series × 10 repeticiones');
  });

  it('incluye un enlace para volver a la lista', async () => {
    renderDetail('2');

    const link = await screen.findByRole('link', { name: 'Volver a la lista' });
    expect(link).toHaveAttribute('href', '/');
  });

  it('muestra un error si el entrenamiento no existe', async () => {
    renderDetail('999');

    expect(await screen.findByRole('alert')).toHaveTextContent(
      'No se encontró el entrenamiento',
    );
    expect(screen.getByRole('link', { name: 'Volver a la lista' })).toBeInTheDocument();
  });

  it('muestra un error si GraphQL no devuelve detalle', async () => {
    server.use(
      graphql.link(GRAPHQL_URL).query('WorkoutDetail', () =>
        HttpResponse.json({ data: { workoutDetail: null } }),
      ),
    );

    renderDetail('2');

    expect(await screen.findByRole('alert')).toHaveTextContent(
      'El entrenamiento no tiene detalle disponible',
    );
  });
});