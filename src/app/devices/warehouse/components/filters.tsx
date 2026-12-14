"use client";

import React from 'react';
import { Input, Select, SelectItem, Button } from '@nextui-org/react';
import { IoSearch } from 'react-icons/io5';
import { GrClear } from 'react-icons/gr';

// Interfaces para las props del componente
interface FilterOption {
  id: string;
  name: string;
}

interface WarehouseFiltersProps {
  models: FilterOption[];
  companies: FilterOption[];
  statuses: string[];
  onFilterChange: (filters: WarehouseFilterValues) => void;
  onClearFilters: () => void;
}

export interface WarehouseFilterValues {
  search?: string;
  model_id?: string;
  device?: string;
  company_id?: string;
  status?: string;
}

const WarehouseFilters: React.FC<WarehouseFiltersProps> = ({ 
  models, 
  companies, 
  statuses, 
  onFilterChange,
  onClearFilters
}) => {
  const [filters, setFilters] = React.useState<WarehouseFilterValues>({});

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFilters((prev) => ({ ...prev, [name]: value }));
  };

  const handleSelectChange = (name: keyof WarehouseFilterValues, value: string) => {
    setFilters((prev) => ({ ...prev, [name]: value }));
  };

  const handleSearch = () => {
    onFilterChange(filters);
  };

  const handleClearFilters = () => {
    setFilters({});
    onClearFilters();
  };

  return (
    <div className="w-full bg-white border border-gray-200 rounded-lg p-4 mb-6">
      {/* Primera fila */}
      <div className="flex flex-wrap items-center gap-4 mb-4">
        {/* Campo de búsqueda */}
        <div className="flex-1 min-w-[250px]">
          <Input
            aria-label="Search"
            name="search"
            placeholder="Introduce para buscar"
            value={filters.search || ''}
            onChange={handleInputChange}
            classNames={{
              base: "w-full",
              input: "text-sm",
              inputWrapper: "h-10 bg-gray-50 border-gray-300 hover:border-gray-400 focus-within:border-blue-500"
            }}
          />
        </div>

        {/* Botón de búsqueda */}
        <Button 
          color="success"
          size="md"
          onClick={handleSearch}
          className="h-10 px-4 bg-green-500 hover:bg-green-600 text-white font-medium rounded-lg"
          startContent={<IoSearch className="w-4 h-4" />}
        >
        </Button>

        {/* Select Uso/Modelo */}
        <div className="w-64">
          <Select
            aria-label="Filtrar por Uso"
            placeholder="Filtrar por Uso"
            selectedKeys={filters.model_id ? [filters.model_id] : []}
            onChange={(e) => handleSelectChange('model_id', e.target.value)}
            classNames={{
              base: "w-full",
              trigger: "h-10 bg-gray-50 border-gray-300 hover:border-gray-400 rounded-lg",
              value: "text-sm text-gray-600"
            }}
          >
            {models.map((model) => (
              <SelectItem key={model.id} value={model.id}>
                {model.name}
              </SelectItem>
            ))}
          </Select>
        </div>

        {/* Select Dispositivo */}
        <div className="w-64">
          <Select
            aria-label="Filtrar por Dispositivo"
            placeholder="Filtrar por Dispositivo"
            selectedKeys={filters.device ? [filters.device] : []}
            onChange={(e) => handleSelectChange('device', e.target.value)}
            classNames={{
              base: "w-full",
              trigger: "h-10 bg-gray-50 border-gray-300 hover:border-gray-400 rounded-lg",
              value: "text-sm text-gray-600"
            }}
          >
            {/* Puedes agregar opciones de dispositivo aquí */}
            <SelectItem key="dispositivo1" value="dispositivo1">
              Dispositivo 1
            </SelectItem>
            <SelectItem key="dispositivo2" value="dispositivo2">
              Dispositivo 2
            </SelectItem>
          </Select>
        </div>
      </div>

      {/* Segunda fila */}
      <div className="flex flex-wrap items-center gap-4">
        {/* Select Compañía */}
        <div className="w-64">
          <Select
            aria-label="Filtrar por Compañía"
            placeholder="Filtrar por Compañía"
            selectedKeys={filters.company_id ? [filters.company_id] : []}
            onChange={(e) => handleSelectChange('company_id', e.target.value)}
            classNames={{
              base: "w-full",
              trigger: "h-10 bg-gray-50 border-gray-300 hover:border-gray-400 rounded-lg",
              value: "text-sm text-gray-600"
            }}
          >
            {companies.map((company) => (
              <SelectItem key={company.id} value={company.id}>
                {company.name}
              </SelectItem>
            ))}
          </Select>
        </div>

        {/* Select Estado */}
        <div className="w-64">
          <Select
            aria-label="Filtrar por Estado"
            placeholder="Filtrar por Estado"
            selectedKeys={filters.status ? [filters.status] : []}
            onChange={(e) => handleSelectChange('status', e.target.value)}
            classNames={{
              base: "w-full",
              trigger: "h-10 bg-gray-50 border-gray-300 hover:border-gray-400 rounded-lg",
              value: "text-sm text-gray-600"
            }}
          >
            {statuses.map((status) => (
              <SelectItem key={status} value={status}>
                <span className="capitalize">{status}</span>
              </SelectItem>
            ))}
          </Select>
        </div>

        {/* Botón de limpiar */}
        <Button 
          variant="light"
          size="md"
          onClick={handleClearFilters}
          className="h-10 px-4 text-orange-500 hover:text-orange-600 hover:bg-orange-50 font-medium rounded-lg"
          startContent={<GrClear className="w-4 h-4" />}
        >
        </Button>
      </div>
    </div>
  );
};

export default WarehouseFilters;