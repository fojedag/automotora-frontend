import { describe, it, expect } from 'vitest';
import { dvRun, validarRun, validarRegistro } from '../validaciones';

const datosValidos = { run: '12345678-5', nombre: 'Ana Soto', correo: 'ana@mail.com', password: 'clave123', region: 'Tarapacá', comuna: 'Iquique' };

describe('utils/validaciones', () => {
  it('calcula el dígito verificador con el algoritmo módulo 11', () => {
    expect(dvRun('12345678')).toBe('5');
    expect(dvRun('15444332')).toBe('0');
    expect(dvRun('19011022')).toBe('2');
    expect(dvRun('18222333')).toBe('6');
  });

  it('acepta RUN válidos con o sin puntos', () => {
    expect(validarRun('12345678-5')).toBe('');
    expect(validarRun('12.345.678-5')).toBe('');
    expect(validarRun('15444332-0')).toBe('');
  });

  it('rechaza RUN vacíos, con formato inválido o con dígito verificador incorrecto', () => {
    expect(validarRun('')).toMatch(/obligatorio/i);
    expect(validarRun('abc')).toMatch(/formato/i);
    expect(validarRun('15444332-1')).toMatch(/dígito verificador/i);
  });

  it('el registro vacío devuelve un error por cada campo', () => {
    const errores = validarRegistro({ run: '', nombre: '', correo: '', password: '', region: '', comuna: '' });
    expect(Object.keys(errores).sort()).toEqual(['comuna', 'correo', 'nombre', 'password', 'region', 'run']);
  });

  it('el registro válido no devuelve errores, y detecta correo y contraseña inválidos', () => {
    expect(validarRegistro(datosValidos)).toEqual({});
    expect(validarRegistro({ ...datosValidos, correo: 'sin-arroba' }).correo).toMatch(/válido/i);
    expect(validarRegistro({ ...datosValidos, password: '123' }).password).toMatch(/6 caracteres/i);
  });
});
