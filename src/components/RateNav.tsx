"use client";

import { useUsdRate } from "../app/context/ExchangeRateContext";


export function RateNav() {
  const { rate, date } = useUsdRate();

    const formatDate = (dateString: string | null) => {
      if (!dateString) return "Fecha no disponible";
      return new Date(dateString).toLocaleDateString('es-VE', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric'
      });
    };

  return (
    <div className="flex flex-col items-center">
      <span className="text-sm">Tasa de demostración USD ({formatDate(date)})</span>
      <div className="flex items-center gap-2">
        <span className="text-2xl text-green-500">{rate} Bs.</span>
      </div>
    </div>
  );
}

export default RateNav;
