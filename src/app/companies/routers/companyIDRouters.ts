import { FaHotel, FaHandHoldingUsd, FaFileInvoiceDollar } from "react-icons/fa";
import { FaBuildingUser } from "react-icons/fa6";
import { RiBankFill } from "react-icons/ri";
// import { MdImportantDevices } from "react-icons/md";
import { GrMoney } from "react-icons/gr";


export const companyIDRouters = [

  // {
  //   name: "Dashboard",
  //   path: "dashboard/",
  //   icon: FaChartBar,
  //   value: () => {},
  //   permission: 'action_view_dashboard'
  // },
  
  {
    name: "Información",
    path: "info_company/",
    icon: FaBuildingUser,
    value: () => {},
    permission: 'action_view_company_information'

  },
  {
    name: "Pagos",
    path: "TransaPayments/",
    icon: FaFileInvoiceDollar,
     value: () => {},
     permission: 'action_view_invoices'
  },
  {
    name: "Transacciones",
    path: "transactions/",
    icon: GrMoney,
     value: () => {},
     permission: 'action_view_transactions'
  },
  {
    name: "Servicios",
    path: "services/",
    icon: FaHandHoldingUsd,
    value: () => {},
    permission: 'action_view_services'
  },
  // {
  //   name: "Dispositivos",
  //   path: "devices/",
  //   icon: MdImportantDevices,
  //   value: () => {},
  //   permission: 'action_view_devices'

  // },
  {
    name: "Metodos de pago",
    path: "methodPayments/",
    icon: RiBankFill,
    value: () => {},
    permission: 'action_view_method_payments'

  },
  {
    name: "Cuentas afiliadas",
    path: "affiliatedAccounts/",
    icon: RiBankFill,
    value: () => {},
    permission: 'action_view_affiliated_accounts'

  },
  {
    name: "Sucursales",
    path: "branches/",
    icon: FaHotel,
     value: () => {},
     permission: 'action_view_branches'
  },
];
