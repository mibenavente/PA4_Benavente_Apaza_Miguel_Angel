import { useEffect, useState } from 'react';

function obtenerTemaInicial() {
  if (typeof window === 'undefined') return 'light';

  try {
    const guardado = window.localStorage.getItem('theme');
    if (guardado === 'dark' || guardado === 'light') {
      return guardado;
    }
  } catch {
    // Si localStorage no está disponible se usa el tema claro por defecto.
  }

  const atributo = document.documentElement.getAttribute('data-theme');
  return atributo === 'dark' ? 'dark' : 'light';
}

export function useTheme() {
  const [theme, setTheme] = useState(obtenerTemaInicial);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    try {
      window.localStorage.setItem('theme', theme);
    } catch {
      // Se ignora si el navegador bloquea el almacenamiento local.
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme((previo) => (previo === 'dark' ? 'light' : 'dark'));
  };

  return { theme, toggleTheme };
}
