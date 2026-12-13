import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import ThemeToggle from '../../components/layout/ThemeToggle';

describe('ThemeToggle', () => {
  beforeEach(() => {
    localStorage.clear();
    document.documentElement.setAttribute('data-theme', 'light');
  });

  afterEach(() => {
    localStorage.clear();
    document.documentElement.removeAttribute('data-theme');
  });

  test('inicia en modo claro por defecto y alterna a oscuro y de vuelta a claro', async () => {
    const user = userEvent.setup();
    render(<ThemeToggle />);

    expect(document.documentElement).toHaveAttribute('data-theme', 'light');

    const botonOscuro = screen.getByRole('button', {
      name: /Cambiar al modo oscuro/i,
    });
    expect(botonOscuro).toHaveTextContent('Modo oscuro');

    await user.click(botonOscuro);

    expect(document.documentElement).toHaveAttribute('data-theme', 'dark');
    expect(localStorage.getItem('theme')).toBe('dark');

    const botonClaro = screen.getByRole('button', {
      name: /Cambiar al modo claro/i,
    });
    expect(botonClaro).toHaveTextContent('Modo claro');

    await user.click(botonClaro);

    expect(document.documentElement).toHaveAttribute('data-theme', 'light');
    expect(localStorage.getItem('theme')).toBe('light');
  });
});
