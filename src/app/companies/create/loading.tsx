import { Spinner } from "@/components/Spinner";

export default function Loading() {
  // Este componente se mostrará automáticamente gracias al App Router de Next.js
  // mientras el contenido de la página `page.tsx` se está cargando en el servidor.
  return <Spinner />;
}
