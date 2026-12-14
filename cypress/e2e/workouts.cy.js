describe('FitTrack - flujos principales', () => {
  describe('lista de entrenamientos', () => {
    beforeEach(() => {
      cy.visit('/');
    });

    it('muestra el título y los entrenamientos de la API REST', () => {
      cy.contains('h1', 'FitTrack').should('be.visible');
      cy.contains('h2', 'Entrenamientos disponibles').should('be.visible');
      cy.get('[data-cy="workout-card"]').should('have.length', 6);
      cy.contains('[data-cy="workout-card"]', 'Carrera ligera')
        .should('contain.text', '30 min')
        .and('contain.text', 'cardio');
    });

    it('filtra los entrenamientos por categoría', () => {
      cy.get('[data-cy="workout-card"]').should('have.length', 6);

      cy.get('#category-filter').select('cardio');
      cy.get('[data-cy="workout-card"]').should('have.length', 3);
      cy.get('[data-cy="workout-card"]').each(($card) => {
        cy.wrap($card).should('contain.text', 'cardio');
      });

      cy.get('#category-filter').select('fuerza');
      cy.get('[data-cy="workout-card"]').should('have.length', 2);

      cy.get('#category-filter').select('todas');
      cy.get('[data-cy="workout-card"]').should('have.length', 6);
    });
  });

  describe('detalle de un entrenamiento', () => {
    it('abre el detalle con ejercicios y calorías de la API GraphQL', () => {
      cy.visit('/');
      cy.get('[aria-label="Ver detalle de Yoga matutino"]').click();

      cy.location('pathname').should('eq', '/workouts/5');
      cy.contains('h2', 'Yoga matutino').should('be.visible');
      cy.contains('Duración: 25 min').should('be.visible');
      cy.contains('Calorías quemadas: 120 kcal').should('be.visible');
      cy.get('[data-cy="exercise-item"]').should('have.length', 3);
      cy.contains('[data-cy="exercise-item"]', 'Saludo al sol').should(
        'contain.text',
        '3 series × 5 repeticiones',
      );
    });

    it('permite volver a la lista desde el detalle', () => {
      cy.visit('/workouts/2');
      cy.contains('h2', 'Rutina de pecho y espalda').should('be.visible');

      cy.contains('a', 'Volver a la lista').click();

      cy.location('pathname').should('eq', '/');
      cy.get('[data-cy="workout-card"]').should('have.length', 6);
    });
  });

  describe('casos de error', () => {
    it('muestra un error si el entrenamiento no existe', () => {
      cy.visit('/workouts/999');

      cy.get('[role="alert"]').should('contain.text', 'No se encontró el entrenamiento');
      cy.contains('a', 'Volver a la lista').should('be.visible');
    });

    it('muestra un error si la API REST falla', () => {
      cy.intercept('GET', 'http://localhost:3001/workouts', { statusCode: 500 });

      cy.visit('/');

      cy.get('[role="alert"]').should(
        'contain.text',
        'No se pudieron cargar los entrenamientos',
      );
    });

    it('muestra un mensaje en una ruta que no existe', () => {
      cy.visit('/ruta-inexistente');

      cy.contains('Página no encontrada').should('be.visible');
    });
  });
});