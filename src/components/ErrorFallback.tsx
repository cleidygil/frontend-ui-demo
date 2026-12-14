"use client";

import React from "react";

export default function ErrorFallback() {
  return (
    <div className="p-6 m-4 rounded-md border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-800">
      <h2 className="text-lg font-semibold mb-2">Ha ocurrido un error inesperado</h2>
      <p className="text-sm mb-4">Intenta recargar la página o volver al dashboard.</p>
      <div className="flex gap-3">
        <button
          className="px-4 py-2 rounded bg-blue-600 text-white hover:bg-blue-700"
          onClick={() => window.location.reload()}
        >
          Recargar
        </button>
        <a
          className="px-4 py-2 rounded border border-neutral-400 dark:border-neutral-600 hover:bg-neutral-100 dark:hover:bg-neutral-700"
          href="/dashboard"
        >
          Ir al Dashboard
        </a>
      </div>
    </div>
  );
}
