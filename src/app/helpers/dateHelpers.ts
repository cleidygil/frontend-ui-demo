export function formatISODate(isoString: string): string {
  const date = new Date(isoString);

  // Extraer año, mes, día, hora y minutos
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0'); // Meses van de 0-11
  const day = String(date.getDate()).padStart(2, '0');
  let hours = date.getHours();
  const minutes = String(date.getMinutes()).padStart(2, '0');

  // Convertir a formato 12h (AM/PM)
  const ampm = hours >= 12 ? 'PM' : 'AM';
  hours = hours % 12 || 12; // Convertir 0h → 12 AM

  // Formatear como "2025-06-09 07:19 PM"
  return `${year}-${month}-${day} ${hours}:${minutes} ${ampm}`;
}

// Ejemplo de uso
const isoDate = "2025-06-09T19:19:32.000000Z";
const formattedDate = formatISODate(isoDate);
console.log(formattedDate); // "2025-06-09 07:19 PM"