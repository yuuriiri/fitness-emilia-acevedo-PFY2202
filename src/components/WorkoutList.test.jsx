import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { http, HttpResponse } from 'msw';
import { server } from '../mocks/server';
import { REST_URL } from '../services/workoutService';
import WorkoutList from './WorkoutList';

function renderList() {
  return render(
    <MemoryRouter>
      <WorkoutList />
    </MemoryRouter>,
  );
}

describe('WorkoutList', () => {
  it('muestra un mensaje de carga y luego los entrenamientos', async () => {
    renderList();

    expect(screen.getByRole('status')).toHaveTextContent('Cargando entrenamientos...');

    expect(await screen.findByRole('heading', { name: 'Carrera ligera' })).toBeInTheDocument();
    expect(screen.getAllByRole('article')).toHaveLength(3);
    expect(screen.queryByRole('status')).not.toBeInTheDocument();
  });

  it('muestra un error si la API REST falla', async () => {
    server.use(
      http.get(`${REST_URL}/workouts`, () => new HttpResponse(null, { status: 500 })),
    );

    renderList();

    expect(await screen.findByRole('alert')).toHaveTextContent(
      'No se pudieron cargar los entrenamientos',
    );
  });

  it('arma el filtro con las categorías que devuelve la API', async () => {
    renderList();
    await screen.findAllByRole('article');

    const options = screen.getAllByRole('option').map((option) => option.textContent);
    expect(options).toEqual(['todas', 'cardio', 'fuerza', 'flexibilidad']);
  });

  it('filtra por categoría y permite volver a ver todas', async () => {
    const user = userEvent.setup();
    renderList();
    await screen.findAllByRole('article');

    await user.selectOptions(screen.getByLabelText('Categoría'), 'fuerza');

    expect(screen.getAllByRole('article')).toHaveLength(1);
    expect(screen.getByRole('heading', { name: 'Rutina de pecho y espalda' })).toBeInTheDocument();
    expect(screen.queryByText('Carrera ligera')).not.toBeInTheDocument();

    await user.selectOptions(screen.getByLabelText('Categoría'), 'todas');

    expect(screen.getAllByRole('article')).toHaveLength(3);
  });
});