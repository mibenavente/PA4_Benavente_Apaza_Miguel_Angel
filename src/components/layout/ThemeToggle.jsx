import { useTheme } from '../../hooks/useTheme';

export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  const esOscuro = theme === 'dark';
  const etiqueta = esOscuro ? 'Cambiar al modo claro' : 'Cambiar al modo oscuro';

  return (
    <button
      type="button"
      className="btn btn-sm btn-theme"
      onClick={toggleTheme}
      aria-label={etiqueta}
      aria-pressed={esOscuro}
      title={etiqueta}
    >
      {esOscuro ? '☀️ Modo claro' : '🌙 Modo oscuro'}
    </button>
  );
}
