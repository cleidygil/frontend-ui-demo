"use client";
import React, { useState } from 'react';
import { EnrichedTransaction } from '@/app/store/transactions/transactionsStore';
import { IoSearchOutline, IoCardOutline } from 'react-icons/io5';
import { useStatsStore } from '@/app/store/dashboard/statsStore';

interface ServiceListProps {
  transactions: EnrichedTransaction[];
  isSuperAdmin?: boolean; // actualmente sin uso, pero mantenido por compatibilidad
}

const ServiceList: React.FC<ServiceListProps> = ({ transactions }) => {
  const { snpStats } = useStatsStore();
  
  // Extraer nombres de servicios de transacciones
  const transactionServices = Array.from(
    new Set(transactions.map((tx) => tx.service_name).filter(Boolean) as string[])
  );
  
  // Agregar "SNP" si hay datos de snpStats
  const allServices = [...transactionServices];
  if (snpStats && snpStats.length > 0) {
    // Verificar si SNP tiene datos reales (no solo array vacío)
    const hasSnpData = snpStats.some(stat => 
      (stat.dates && stat.dates.length > 0) || 
      (stat.data && stat.data.length > 0) ||
      (stat.quantity ?? 0) > 0
    );
    
    if (hasSnpData && !allServices.includes('SNP')) {
      allServices.push('SNP');
    }
  }
  
  const [search, setSearch] = useState('');
  const handleSearchChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setSearch(event.target.value);
  };

  const filteredServices = allServices.filter(name => 
    name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="bg-white p-6 rounded-lg shadow-sm flex flex-col w-full">
      <h2 className="text-lg font-semibold text-gray-800 mb-4">Servicios Disponibles</h2>
      
      {/* Barra de búsqueda mejorada */}
      <div className="flex items-center gap-2 mb-4">
        <div className="relative flex-1">
          <input
            type="text"
            value={search}
            onChange={handleSearchChange}
            placeholder="Buscar servicios..."
            className="w-full px-4 py-2 pl-10 bg-white border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
          />
          <IoSearchOutline className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
        </div>
        <button className="bg-green-600 text-white px-3 py-2 rounded-lg hover:bg-green-700 transition-colors">
          <IoSearchOutline className="h-4 w-4" />
        </button>
      </div>

      {/* Lista de servicios mejorada */}
      <div className="overflow-y-auto pr-2 max-h-64 space-y-2">
        {filteredServices.map((name) => (
          <div key={name} className="flex items-center p-3 bg-gray-50 hover:bg-green-50 rounded-lg transition-colors border border-gray-100 hover:border-green-200">
            <div className={`w-8 h-8 rounded-lg flex items-center justify-center mr-3 flex-shrink-0 ${
              name === 'SNP' ? 'bg-blue-100' : 'bg-green-100'
            }`}>
              <IoCardOutline className={`text-lg ${
                name === 'SNP' ? 'text-blue-600' : 'text-green-600'
              }`} />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-gray-900 truncate">
                {name}
              </p>
              <p className="text-xs text-gray-500">
                {name === 'SNP' ? 'Pagos SNP' : 'Servicio activo'}
              </p>
            </div>
          </div>
        ))}

        {filteredServices.length === 0 && search && (
          <div className="text-center py-8">
            <IoCardOutline className="mx-auto h-12 w-12 text-gray-300 mb-3" />
            <p className="text-gray-500 text-sm">
              No se encontraron servicios que coincidan con &quot;{search}&quot;
            </p>
          </div>
        )}

        {allServices.length === 0 && (
          <div className="text-center py-8">
            <IoCardOutline className="mx-auto h-12 w-12 text-gray-300 mb-3" />
            <p className="text-gray-500 text-sm">
              No se encontraron servicios disponibles
            </p>
          </div>
        )}
      </div>

      {/* Footer con contador */}
      {filteredServices.length > 0 && (
        <div className="mt-4 pt-3 border-t border-gray-100">
          <p className="text-xs text-gray-500 text-center">
            {filteredServices.length} servicio{filteredServices.length !== 1 ? 's' : ''} disponible{filteredServices.length !== 1 ? 's' : ''}
          </p>
        </div>
      )}
    </div>
  );
};

export default ServiceList;
