import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import WorkoutCard from './WorkoutCard';

const workout = {
  id: '1',
  title: 'Carrera ligera',
  duration: 30,
  category: 'cardio',
};

describe('WorkoutCard', () => {
  beforeEach(() => {
    render(
      <MemoryRouter>
        <WorkoutCard workout={workout} />
      </MemoryRouter>,
    );
  });

  it('muestra título, duración y categoría', () => {
    expect(screen.getByRole('heading', { name: 'Carrera ligera' })).toBeInTheDocument();
    expect(screen.getByText('30 min')).toBeInTheDocument();
    expect(screen.getByText('cardio')).toBeInTheDocument();
  });

  it('tiene un enlace al detalle del entrenamiento', () => {
    const link = screen.getByRole('link', { name: 'Ver detalle de Carrera ligera' });
    expect(link).toHaveAttribute('href', '/workouts/1');
  });
});