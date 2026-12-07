// Validaciones de formularios en JavaScript (se ejecutan antes de enviar datos al backend).

/** Calcula el dígito verificador de un RUN con el algoritmo módulo 11 (el mismo que usa el backend). */
export function dvRun(cuerpo) {
  let suma = 1;
  let multiplicador = 0;
  let n = Number(cuerpo);
  while (n > 0) {
    suma = (suma + (n % 10) * (9 - (multiplicador % 6))) % 11;
    multiplicador += 1;
    n = Math.floor(n / 10);
  }
  return suma ? String(suma - 1) : 'K';
}

/** Devuelve un mensaje de error, o '' si el RUN es válido. Acepta puntos y guion. */
export function validarRun(valor) {
  const limpio = String(valor || '').replace(/[.\s]/g, '').toUpperCase();
  if (!limpio) return 'El RUN es obligatorio.';
  if (!/^\d{7,8}-[\dK]$/.test(limpio)) return 'Formato de RUN inválido. Ejemplo: 12345678-5.';
  const [cuerpo, dv] = limpio.split('-');
  return dvRun(cuerpo) === dv ? '' : 'El dígito verificador del RUN no es correcto.';
}

/** Valida el formulario de registro. Devuelve un objeto { campo: mensaje }; vacío si todo está correcto. */
export function validarRegistro({ run, nombre, correo, password, region, comuna }) {
  const errores = {};
  const errRun = validarRun(run);
  if (errRun) errores.run = errRun;
  if (!String(nombre || '').trim()) errores.nombre = 'El nombre es obligatorio.';
  else if (String(nombre).length > 100) errores.nombre = 'El nombre no puede superar los 100 caracteres.';
  if (!String(correo || '').trim()) errores.correo = 'El correo electrónico es obligatorio.';
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(correo).trim())) errores.correo = 'Ingresa un correo electrónico válido.';
  if (!password) errores.password = 'La contraseña es obligatoria.';
  else if (String(password).length < 6) errores.password = 'La contraseña debe tener al menos 6 caracteres.';
  if (!region) errores.region = 'Selecciona una región.';
  if (!comuna) errores.comuna = 'Selecciona una comuna.';
  return errores;
}
