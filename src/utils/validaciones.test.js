import { validarEvento, validarParticipante, esFormularioValido } from './validaciones';

const eventoValido = {
  titulo: 'Taller de React', tipo: 'taller', fecha: '2027-01-05', lugar: 'Lab 3', cupo: 20,
};

test('acepta un evento válido', () => {
  expect(validarEvento(eventoValido)).toEqual({});
});

test('exige título, fecha y lugar', () => {
  const errores = validarEvento({ ...eventoValido, titulo: '', fecha: '', lugar: '' });
  expect(errores).toHaveProperty('titulo');
  expect(errores).toHaveProperty('fecha');
  expect(errores).toHaveProperty('lugar');
});

test('rechaza cupos no enteros, cero o vacíos', () => {
  expect(validarEvento({ ...eventoValido, cupo: 0 })).toHaveProperty('cupo');
  expect(validarEvento({ ...eventoValido, cupo: '2.5' })).toHaveProperty('cupo');
  expect(validarEvento({ ...eventoValido, cupo: '' })).toHaveProperty('cupo');
});

test('rechaza un tipo de evento inexistente', () => {
  expect(validarEvento({ ...eventoValido, tipo: 'feria' })).toHaveProperty('tipo');
});

test('valida el correo electrónico del participante', () => {
  const base = { nombre: 'Ana Torres', tipo: 'estudiante' };
  expect(validarParticipante({ ...base, email: 'ana@uni.edu' })).toEqual({});
  expect(validarParticipante({ ...base, email: 'ana-uni' })).toHaveProperty('email');
});

test('esFormularioValido devuelve true solo sin errores', () => {
  expect(esFormularioValido({})).toBe(true);
  expect(esFormularioValido({ titulo: 'x' })).toBe(false);
});
