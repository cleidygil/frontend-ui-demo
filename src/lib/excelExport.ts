import * as XLSX from 'xlsx';
import { saveAs } from 'file-saver';

export interface ExcelExportOptions {
  filename?: string;
  sheetName?: string;
  headers?: { [key: string]: string };
  dateFormat?: boolean;
}

export interface ExcelData {
  [key: string]: any;
}

/**
 * Exporta datos a un archivo Excel
 * @param data - Array de objetos con los datos a exportar
 * @param options - Opciones de configuración para la exportación
 */
export const exportToExcel = (data: ExcelData[], options: ExcelExportOptions = {}) => {
  const {
    filename = 'reporte',
    sheetName = 'Datos',
    headers = {},
    dateFormat = true
  } = options;

  if (!data || data.length === 0) {
    console.warn('No hay datos para exportar');
    return;
  }

  try {
    // Procesar datos con headers personalizados si se proporcionan
    const processedData = data.map(row => {
      const processedRow: ExcelData = {};
      
      Object.keys(row).forEach(key => {
        const headerName = headers[key] || key;
        let value = row[key];
        
        // Formatear fechas si está habilitado
        if (dateFormat && value && typeof value === 'string') {
          // Detectar formato de fecha ISO
          if (value.match(/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}/)) {
            const date = new Date(value);
            value = date.toLocaleDateString('es-VE') + ' ' + date.toLocaleTimeString('es-VE');
          }
          // Detectar formato de fecha DD-MM-YYYY
          else if (value.match(/^\d{2}-\d{2}-\d{4}$/)) {
            const [day, month, year] = value.split('-');
            value = `${day}/${month}/${year}`;
          }
        }
        
        processedRow[headerName] = value;
      });
      
      return processedRow;
    });

    // Crear hoja de trabajo
    const worksheet = XLSX.utils.json_to_sheet(processedData);
    
    // Ajustar ancho de columnas automáticamente
    const columnWidths = Object.keys(processedData[0] || {}).map(key => {
      const maxLength = Math.max(
        key.length,
        ...processedData.map(row => String(row[key] || '').length)
      );
      return { wch: Math.min(maxLength + 2, 50) }; // Máximo 50 caracteres
    });
    
    worksheet['!cols'] = columnWidths;

    // Crear libro de trabajo
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, sheetName);

    // Generar archivo Excel
    const excelBuffer = XLSX.write(workbook, { 
      bookType: 'xlsx', 
      type: 'array' 
    });

    // Crear blob y descargar
    const fileType = 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet;charset=UTF-8';
    const blob = new Blob([excelBuffer], { type: fileType });
    
    const timestamp = new Date().toISOString().split('T')[0];
    const finalFilename = `${filename}_${timestamp}.xlsx`;
    
    saveAs(blob, finalFilename);
    
    console.log(`Archivo Excel exportado: ${finalFilename}`);
    
  } catch (error) {
    console.error('Error al exportar a Excel:', error);
    throw new Error('Error al generar el archivo Excel');
  }
};

/**
 * Exporta datos de transacciones a Excel con formato específico
 */
export const exportTransactionsToExcel = (transactions: any[]) => {
  const headers = {
    id: 'ID Transacción',
    company_name: 'Compañía',
    service_name: 'Servicio',
    amount: 'Monto (Bs.)',
    status: 'Estado',
    initiated_at: 'Fecha Iniciada',
    completed_at: 'Fecha Completada',
    reference: 'Referencia',
    phone: 'Teléfono',
    bank_name: 'Banco'
  };

  exportToExcel(transactions, {
    filename: 'transacciones',
    sheetName: 'Transacciones',
    headers
  });
};

/**
 * Exporta datos de pagos SNP a Excel con formato específico
 */
export const exportPaymentsToExcel = (payments: any[]) => {
  const headers = {
    id: 'ID Pago',
    company_name: 'Compañía',
    amount: 'Monto (Bs.)',
    date: 'Fecha',
    status: 'Estado',
    reference: 'Referencia',
    payment_method: 'Método de Pago',
    description: 'Descripción'
  };

  exportToExcel(payments, {
    filename: 'Reporte_notificacion_pagos',
    sheetName: 'Pagos SNP',
    headers
  });
};

/**
 * Exporta estadísticas del dashboard a Excel
 */
export const exportStatsToExcel = (stats: any[], snpStats: any[] = []) => {
  // Combinar datos de transacciones y SNP
  const combinedData = [
    ...stats.map(stat => ({
      tipo: 'Transacciones',
      company_name: stat.company_name,
      service_name: stat.service_name || 'N/A',
      quantity: stat.quantity,
      total: stat.total,
      periodo: 'Últimos 15 días'
    })),
    ...snpStats.map(stat => ({
      tipo: 'Pagos SNP',
      company_name: stat.company_name,
      service_name: 'SNP (Pagos)',
      quantity: stat.total_quantity,
      total: stat.total_amount,
      periodo: 'Últimos 15 días'
    }))
  ];

  const headers = {
    tipo: 'Tipo',
    company_name: 'Compañía',
    service_name: 'Servicio',
    quantity: 'Cantidad',
    total: 'Total (Bs.)',
    periodo: 'Período'
  };

  exportToExcel(combinedData, {
    filename: 'estadisticas_dashboard',
    sheetName: 'Estadísticas',
    headers
  });
};