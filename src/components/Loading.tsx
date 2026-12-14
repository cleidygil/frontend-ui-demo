export default function Loading() {
  return (
    <div className="flex h-screen items-center justify-center">
    <div className="flex flex-col items-center justify-center mx-auto text-center " >
      <div className="w-20 h-20 border-4 border-gray-200 border-t-green-600 rounded-full animate-spin mb-4"></div>
      <p className="text-gray-600">Cargando contenido...</p>
    </div>
    </div>
  );
}
