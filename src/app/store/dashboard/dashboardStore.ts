import { create } from 'zustand';

interface Stat {
  subtitle: string | undefined;
  title: string;
  value: string;
  secondaryValue?: string;
  icon?: string;
}

interface DashboardState {
  dataStats: Stat[];
  setDataStats: (stats: Stat[]) => void;
  reset: () => void;
}

const initialStats: Stat[] = [
  {
    title: "Compañías",
    subtitle: "",
    value: "0",
    secondaryValue: "",
    icon: "FaBuilding",
  },
  {
    title: "Transacciones",
    subtitle: "",
    value: "0",
    secondaryValue: "",
    icon: "IoReceiptOutline",
  },
  {
    title: "Acumulado",
    subtitle: "",
    value: "Bs. 0,00",
    secondaryValue: "",
    icon: "IoWalletOutline",
  },
];

export const useDashboardStore = create<DashboardState>((set) => ({
  dataStats: initialStats,
  setDataStats: (dataStats) => set({ dataStats }),
  reset: () => set({ dataStats: initialStats }),
}));
