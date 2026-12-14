"use client";

import React, { useState, useRef, useEffect } from 'react';
import { IoCalendarOutline, IoCloseOutline, IoCheckmarkOutline, IoRefreshOutline } from 'react-icons/io5';
import { DateRange } from 'react-day-picker';
import { Calendar } from '@/components/ui/calendar';
import { usePaymentsStore } from '@/app/store/payments/paymentsStore';

interface DateRangeSelectorPayProps {
  className?: string;
}

const DateRangeSelectorPay: React.FC<DateRangeSelectorPayProps> = ({ 
  className = ""
}) => {
  const { filters, setFilter } = usePaymentsStore();
  const [isOpen, setIsOpen] = useState(false);
  const [selectedRange, setSelectedRange] = useState<DateRange | undefined>();
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Inicializar el rango seleccionado basado en el store
  useEffect(() => {
    if (filters.start_date && filters.end_date) {
      setSelectedRange({
        from: new Date(filters.start_date + 'T00:00:00'),
        to: new Date(filters.end_date + 'T00:00:00')
      });
    }
  }, [filters.start_date, filters.end_date]);

  // Cerrar dropdown al hacer click fuera
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
        // Resetear al rango actual del store
        if (filters.start_date && filters.end_date) {
          setSelectedRange({
            from: new Date(filters.start_date + 'T00:00:00'),
            to: new Date(filters.end_date + 'T00:00:00')
          });
        }
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [filters.start_date, filters.end_date]);

  // Formatear fecha para mostrar
  const formatDisplayDate = (dateString: string) => {
    if (!dateString) return '';
    const date = new Date(dateString + 'T00:00:00');
    return date.toLocaleDateString('es-VE', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric'
    });
  };

  // Convertir Date a string sin problemas de zona horaria
  const dateToString = (date: Date): string => {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  };

  // Aplicar filtro de fechas
  const handleApply = () => {
    if (selectedRange?.from && selectedRange?.to) {
      const startDateStr = dateToString(selectedRange.from);
      const endDateStr = dateToString(selectedRange.to);
      
      setFilter('start_date', startDateStr);
      setFilter('end_date', endDateStr);
      
      setIsOpen(false);
    }
  };

  // Limpiar filtros de fecha
  const handleClear = () => {
    setSelectedRange(undefined);
    setFilter('start_date', null);
    setFilter('end_date', null);
    setIsOpen(false);
  };

  // Limpiar selección actual del calendario
  const handleClearSelection = () => {
    setSelectedRange(undefined);
  };

  // Manejar selección del calendario
  const handleRangeSelect = (range: DateRange | undefined) => {
    setSelectedRange(range);
  };

  return (
    <div className={`relative ${className}`} ref={dropdownRef}>
      {/* Trigger Button */}
      <div 
        onClick={() => setIsOpen(!isOpen)}
        className="h-11 px-3 py-2 border border-gray-300 rounded-lg bg-white cursor-pointer hover:border-blue-500 focus:border-blue-500 focus:ring-blue-500 transition-colors flex items-center justify-between"
      >
        <span className="text-sm text-gray-700">
          {filters.start_date && filters.end_date 
            ? `${formatDisplayDate(filters.start_date)} - ${formatDisplayDate(filters.end_date)}`
            : 'Seleccionar rango de fechas'
          }
        </span>
        <IoCalendarOutline className="h-4 w-4 text-gray-400" />
      </div>

      {/* Dropdown */}
      {isOpen && (
        <div className="absolute top-full left-0 mt-2 bg-white border border-gray-200 rounded-lg shadow-xl p-4 z-[9999] w-80">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-medium text-gray-700">Seleccionar Rango de Fechas</h3>
              {selectedRange?.from && (
                <button
                  onClick={handleClearSelection}
                  className="flex items-center px-2 py-1 text-xs font-medium text-red-600 bg-red-50 rounded-md hover:bg-red-100 transition-colors"
                >
                  <IoRefreshOutline className="w-3 h-3 mr-1" />
                  Limpiar Selección
                </button>
              )}
            </div>
            
            {/* Calendario único con navegación mejorada */}
            <div className="flex justify-center">
              <Calendar
                mode="range"
                selected={selectedRange}
                onSelect={handleRangeSelect}
                numberOfMonths={1}
                captionLayout="dropdown"
                className="rounded-md border"
                classNames={{
                  day_range_start: "bg-green-500 text-white hover:bg-green-600",
                  day_range_end: "bg-green-500 text-white hover:bg-green-600",
                  day_range_middle: "bg-green-100 text-green-900",
                  day_selected: "bg-green-500 text-white hover:bg-green-600",
                  dropdown_root: "relative",
                  dropdown: "absolute bg-white border border-gray-200 rounded-md shadow-lg z-[9999] p-2",
                  caption_label: "text-sm font-medium cursor-pointer hover:bg-gray-100 rounded px-2 py-1",
                }}
                fromYear={2020}
                toYear={2025}
              />
            </div>

            {/* Información del rango seleccionado */}
            {selectedRange?.from && selectedRange?.to && (
              <div className="text-center text-sm text-gray-600 bg-green-50 p-2 rounded-md">
                <span className="font-medium">Rango seleccionado:</span>
                <br />
                {formatDisplayDate(dateToString(selectedRange.from))} - {formatDisplayDate(dateToString(selectedRange.to))}
              </div>
            )}

            {/* Mensaje cuando no hay selección */}
            {!selectedRange?.from && (
              <div className="text-center text-sm text-gray-500 bg-gray-50 p-2 rounded-md">
                Selecciona una fecha de inicio haciendo click en el calendario
              </div>
            )}

            {/* Mensaje cuando solo hay fecha de inicio */}
            {selectedRange?.from && !selectedRange?.to && (
              <div className="text-center text-sm text-blue-600 bg-blue-50 p-2 rounded-md">
                <span className="font-medium">Fecha de inicio:</span> {formatDisplayDate(dateToString(selectedRange.from))}
                <br />
                <span className="text-xs">Selecciona la fecha de fin</span>
              </div>
            )}

            {/* Botones de acción */}
            <div className="flex justify-between space-x-2 pt-2">
              <button
                onClick={handleClear}
                className="flex items-center px-4 py-2 text-sm font-medium text-gray-600 bg-gray-100 rounded-md hover:bg-gray-200 transition-colors"
              >
                <IoCloseOutline className="w-4 h-4 mr-1" />
                Limpiar
              </button>
              
              <button
                onClick={handleApply}
                disabled={!selectedRange?.from || !selectedRange?.to}
                className="flex items-center px-4 py-2 text-sm font-medium text-white bg-green-500 rounded-md hover:bg-green-600 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors"
              >
                <IoCheckmarkOutline className="w-4 h-4 mr-1" />
                Aplicar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default DateRangeSelectorPay;
