import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import NotFoundPage from '../../pages/NotFoundPage';

describe('NotFoundPage', () => {
  test('muestra el mensaje 404 y un enlace al inicio', () => {
    render(
      <MemoryRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
        <NotFoundPage />
      </MemoryRouter>
    );

    expect(screen.getByText('404')).toBeInTheDocument();
    expect(screen.getByText(/Página no encontrada/i)).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Ir al inicio/i })).toHaveAttribute(
      'href',
      '/'
    );
  });
});
