
export const logout = () => {
  // Eliminar la cookie de autenticación
  // Redirigir al usuario a la página de inicio de sesión
  window.location.href = "/auth";
};
