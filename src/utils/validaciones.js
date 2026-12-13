export const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const TIPOS_EVENTO = ['conferencia', 'taller', 'seminario'];
const TIPOS_PARTICIPANTE = ['estudiante', 'docente'];

export function validarEvento(valores) {
  const errores = {};
  const titulo = (valores.titulo || '').trim();
  if (!titulo) errores.titulo = 'El título es obligatorio.';
  else if (titulo.length < 5) errores.titulo = 'Debe tener al menos 5 caracteres.';

  if (!TIPOS_EVENTO.includes(valores.tipo)) errores.tipo = 'Seleccione un tipo válido.';
  if (!valores.fecha) errores.fecha = 'La fecha es obligatoria.';
  if (!(valores.lugar || '').trim()) errores.lugar = 'El lugar es obligatorio.';

  const cupo = Number(valores.cupo);
  if (!Number.isInteger(cupo) || cupo <= 0) {
    errores.cupo = 'El cupo debe ser un número entero mayor que cero.';
  }
  return errores;
}

export function validarParticipante(valores) {
  const errores = {};
  if ((valores.nombre || '').trim().length < 3) {
    errores.nombre = 'El nombre debe tener al menos 3 caracteres.';
  }
  if (!EMAIL_REGEX.test(valores.email || '')) {
    errores.email = 'Ingrese un correo electrónico válido.';
  }
  if (!TIPOS_PARTICIPANTE.includes(valores.tipo)) {
    errores.tipo = 'Seleccione un tipo válido.';
  }
  return errores;
}

export const esFormularioValido = (errores) => Object.keys(errores).length === 0;
