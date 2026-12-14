import Cookies from 'js-cookie';

// Guarda cualquier tipo de valor (se stringificará si es un objeto/array)
export const setCookie = (name: string, value: unknown, options?: Cookies.CookieAttributes) => {
  const stringValue = typeof value === 'string' ? value : JSON.stringify(value);
  Cookies.set(name, stringValue, { expires: 1, path: '/', ...options }); // expires: 1 día
};

// Obtiene el valor de una cookie y lo parsea si es un JSON string
export const getCookie = (name: string): unknown | null => { // Devolver null si no se encuentra o hay error
  const cookieValue = Cookies.get(name);

  if (cookieValue === undefined || cookieValue === null) {
    return null; // Cookie no encontrada
  }

  try {
    // Intenta parsear, si falla, devuelve el string tal cual (podría no ser JSON)
    return JSON.parse(cookieValue);
  } catch {
    // Si no es un string JSON válido, devuelve el valor crudo (podría ser un string simple)
    return cookieValue;
  }
};

// Eliminar una cookie
export const deleteCookie = (name: string) => {
  Cookies.remove(name, { path: '/' }); // Asegurar que se elimina del path correcto
};