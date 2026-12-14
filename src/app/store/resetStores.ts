import { useDashboardStore } from './dashboard/dashboardStore';
import { useTransactionsStore } from './transactions/transactionsStore';
// Agrega aquí otros stores que requieran limpieza global

/**
 * Resetea el estado global de todos los stores.
 * Llamar cuando el usuario hace logout o cuando sea necesario limpiar el estado.
 */
export const resetAllStores = () => {
  useDashboardStore.getState().reset();
  useTransactionsStore.getState().reset();

  // ...añade más según crezcan
};
