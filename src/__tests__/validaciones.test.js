import {
  calcularCuposDisponibles,
  obtenerFechaHoy,
  validarEvento,
  validarParticipante,
} from '../utils/validaciones';

describe('validaciones.js', () => {
  const eventoValido = {
    titulo: 'Taller de Arquitectura Frontend',
    tipo: 'taller',
    fecha: '2099-05-20',
    hora: '14:30',
    lugar: 'Laboratorio 2',
    descripcion: 'Práctica guiada.',
    cupo: 30,
  };

  test('acepta un evento válido sin errores', () => {
    expect(validarEvento(eventoValido)).toEqual({});
  });

  test('rechaza títulos vacíos, muy cortos o muy largos', () => {
    expect(validarEvento({ ...eventoValido, titulo: '' }).titulo).toBeDefined();
    expect(validarEvento({ ...eventoValido, titulo: 'abc' }).titulo).toMatch(/5 y 100/);
    expect(validarEvento({ ...eventoValido, titulo: 'x'.repeat(101) }).titulo).toMatch(/5 y 100/);
  });

  test('rechaza fechas pasadas al crear, pero permite fechas existentes al editar', () => {
    const fechaPasada = '2020-01-10';
    expect(validarEvento({ ...eventoValido, fecha: fechaPasada }).fecha).toMatch(/anterior a hoy/);
    expect(validarEvento({ ...eventoValido, fecha: fechaPasada }, { esEdicion: true }).fecha).toBeUndefined();
  });

  test('rechaza cupos menores o iguales a 0 o no enteros', () => {
    expect(validarEvento({ ...eventoValido, cupo: 0 }).cupo).toMatch(/mayor que 0/);
    expect(validarEvento({ ...eventoValido, cupo: -5 }).cupo).toMatch(/mayor que 0/);
    expect(validarEvento({ ...eventoValido, cupo: 10.5 }).cupo).toMatch(/entero/);
  });

  test('rechaza email inválido y campos vacíos en participante', () => {
    const errores = validarParticipante({
      nombre: '',
      email: 'correo-invalido',
      tipo: 'otro',
    });
    expect(errores.nombre).toBeDefined();
    expect(errores.email).toMatch(/válido/);
    expect(errores.tipo).toBeDefined();
  });

  test('acepta un participante válido', () => {
    expect(
      validarParticipante({
        nombre: 'Elena Quispe',
        email: 'elena@continental.edu.pe',
        tipo: 'estudiante',
      })
    ).toEqual({});
  });

  test('calcula correctamente los cupos disponibles sin negativos', () => {
    expect(calcularCuposDisponibles({ cupo: 20, inscritosCount: 7 })).toBe(13);
    expect(calcularCuposDisponibles({ cupo: 2, inscritosCount: 2 })).toBe(0);
    expect(calcularCuposDisponibles({ cupo: 2, inscritosCount: 5 })).toBe(0);
    expect(calcularCuposDisponibles(null)).toBe(0);
  });

  test('obtenerFechaHoy retorna formato AAAA-MM-DD', () => {
    expect(obtenerFechaHoy()).toMatch(/^\d{4}-\d{2}-\d{2}$/);
  });

  test('rechaza fecha inexistente, hora inválida, descripción larga y cupo no numérico', () => {
    expect(validarEvento({ ...eventoValido, fecha: '2026-02-30' }).fecha).toMatch(
      /formato válido/
    );
    expect(validarEvento({ ...eventoValido, hora: '25:00' }).hora).toMatch(/HH:MM/);
    expect(
      validarEvento({ ...eventoValido, descripcion: 'x'.repeat(501) }).descripcion
    ).toMatch(/500/);
    expect(validarEvento({ ...eventoValido, cupo: 'abc' }).cupo).toMatch(/entero/);
  });

  test('exige email cuando el campo está vacío', () => {
    expect(
      validarParticipante({ nombre: 'Ana', email: '', tipo: 'estudiante' }).email
    ).toMatch(/obligatorio/);
  });
});
