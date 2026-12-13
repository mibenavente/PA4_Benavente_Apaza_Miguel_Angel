export const TIPOS_EVENTO = ['conferencia', 'taller', 'seminario'];
export const TIPOS_PARTICIPANTE = ['estudiante', 'docente'];

const REGEX_FECHA = /^\d{4}-\d{2}-\d{2}$/;
const REGEX_HORA = /^([01]\d|2[0-3]):([0-5]\d)$/;
const REGEX_EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Retorna la fecha local actual en formato AAAA-MM-DD.
 */
export function obtenerFechaHoy() {
  const ahora = new Date();
  const anio = ahora.getFullYear();
  const mes = String(ahora.getMonth() + 1).padStart(2, '0');
  const dia = String(ahora.getDate()).padStart(2, '0');
  return `${anio}-${mes}-${dia}`;
}

/**
 * Calcula los cupos disponibles de un evento sin permitir valores negativos.
 */
export function calcularCuposDisponibles(evento) {
  if (!evento) return 0;
  const cupo = Number(evento.cupo) || 0;
  const inscritos = Number(evento.inscritosCount) || 0;
  return Math.max(0, cupo - inscritos);
}

/**
 * Verifica que una cadena AAAA-MM-DD represente una fecha de calendario válida.
 */
function esFechaCalendarioValida(fechaStr) {
  if (!REGEX_FECHA.test(fechaStr)) return false;
  const [anio, mes, dia] = fechaStr.split('-').map(Number);
  const fecha = new Date(anio, mes - 1, dia);
  return (
    fecha.getFullYear() === anio &&
    fecha.getMonth() === mes - 1 &&
    fecha.getDate() === dia
  );
}

/**
 * Valida los campos de un evento universitario.
 * @param {Object} evento Datos del formulario
 * @param {Object} opciones Opciones de validación ({ esEdicion })
 * @returns {Object} Objeto con mensajes de error por campo
 */
export function validarEvento(evento, { esEdicion = false } = {}) {
  const errores = {};
  const titulo = (evento?.titulo || '').trim();
  const tipo = (evento?.tipo || '').trim();
  const fecha = (evento?.fecha || '').trim();
  const hora = (evento?.hora || '').trim();
  const lugar = (evento?.lugar || '').trim();
  const descripcion = evento?.descripcion || '';
  const cupoRaw = evento?.cupo;

  if (!titulo) {
    errores.titulo = 'El título es obligatorio.';
  } else if (titulo.length < 5 || titulo.length > 100) {
    errores.titulo = 'El título debe tener entre 5 y 100 caracteres.';
  }

  if (!tipo) {
    errores.tipo = 'El tipo de evento es obligatorio.';
  } else if (!TIPOS_EVENTO.includes(tipo)) {
    errores.tipo = 'El tipo debe ser conferencia, taller o seminario.';
  }

  if (!fecha) {
    errores.fecha = 'La fecha es obligatoria.';
  } else if (!esFechaCalendarioValida(fecha)) {
    errores.fecha = 'La fecha debe tener un formato válido (AAAA-MM-DD).';
  } else if (!esEdicion && fecha < obtenerFechaHoy()) {
    errores.fecha = 'La fecha no puede ser anterior a hoy.';
  }

  if (!hora) {
    errores.hora = 'La hora es obligatoria.';
  } else if (!REGEX_HORA.test(hora)) {
    errores.hora = 'La hora debe tener formato HH:MM (24 horas).';
  }

  if (!lugar) {
    errores.lugar = 'El lugar es obligatorio.';
  }

  if (descripcion.length > 500) {
    errores.descripcion = 'La descripción no puede superar los 500 caracteres.';
  }

  const cupoNumero = Number(cupoRaw);
  if (cupoRaw === '' || cupoRaw === null || cupoRaw === undefined) {
    errores.cupo = 'El cupo es obligatorio.';
  } else if (!Number.isInteger(cupoNumero) || cupoNumero <= 0) {
    errores.cupo = 'El cupo debe ser un número entero mayor que 0.';
  }

  return errores;
}

/**
 * Valida los campos de un participante.
 * @param {Object} participante Datos del formulario
 * @returns {Object} Objeto con mensajes de error por campo
 */
export function validarParticipante(participante) {
  const errores = {};
  const nombre = (participante?.nombre || '').trim();
  const email = (participante?.email || '').trim();
  const tipo = (participante?.tipo || '').trim();

  if (!nombre) {
    errores.nombre = 'El nombre es obligatorio.';
  }

  if (!email) {
    errores.email = 'El email es obligatorio.';
  } else if (!REGEX_EMAIL.test(email)) {
    errores.email = 'Ingresa un email con formato válido.';
  }

  if (!tipo) {
    errores.tipo = 'El tipo de participante es obligatorio.';
  } else if (!TIPOS_PARTICIPANTE.includes(tipo)) {
    errores.tipo = 'El tipo debe ser estudiante o docente.';
  }

  return errores;
}
