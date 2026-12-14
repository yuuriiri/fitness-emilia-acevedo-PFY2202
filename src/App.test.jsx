import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import App from './App';

function renderApp(route = '/') {
  return render(
    <MemoryRouter initialEntries={[route]}>
      <App />
    </MemoryRouter>,
  );
}

describe('App', () => {
  it('muestra el título y la lista de entrenamientos en la ruta principal', async () => {
    renderApp('/');

    expect(screen.getByRole('heading', { level: 1, name: 'FitTrack' })).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { name: 'Entrenamientos disponibles' }),
    ).toBeInTheDocument();
    expect(await screen.findAllByRole('article')).toHaveLength(3);
  });

  it('navega al detalle de un entrenamiento y vuelve a la lista', async () => {
    const user = userEvent.setup();
    renderApp('/');

    await user.click(await screen.findByRole('link', { name: 'Ver detalle de Yoga matutino' }));

    expect(
      await screen.findByRole('heading', { level: 2, name: 'Yoga matutino' }),
    ).toBeInTheDocument();
    expect(screen.getByText('Calorías quemadas: 120 kcal')).toBeInTheDocument();

    await user.click(screen.getByRole('link', { name: 'Volver a la lista' }));

    expect(await screen.findAllByRole('article')).toHaveLength(3);
  });

  it('abre directamente el detalle cuando la ruta incluye el id', async () => {
    renderApp('/workouts/1');

    expect(
      await screen.findByRole('heading', { level: 2, name: 'Carrera ligera' }),
    ).toBeInTheDocument();
  });

  it('muestra un mensaje en una ruta que no existe', () => {
    renderApp('/ruta-inexistente');

    expect(screen.getByText('Página no encontrada')).toBeInTheDocument();
  });
});