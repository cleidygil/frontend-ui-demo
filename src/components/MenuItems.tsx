import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  IoBarChart, IoSettings, IoWalletOutline, IoCard, IoFileTrayFullOutline, IoPeople, IoServer, IoList, IoAddCircle, IoPricetagOutline, IoHardwareChipOutline, IoCreate
} from 'react-icons/io5';
import { SiHomebridge } from "react-icons/si";
import { FaBuilding, FaChevronDown, FaWarehouse, FaIndustry } from 'react-icons/fa';
import clsx from 'clsx';
import { useAuth } from '@/app/context/auth-context'; 
import { AppMenu } from '@/app/config/menu'; 
import { useAuthStore } from '@/app/store/authStore';

const iconMap: { [key: string]: React.ElementType } = {
  'Estadisticas': IoBarChart,
  'Compañías': FaBuilding,
  'Transacciones': IoWalletOutline,
  'Administrador de Dispositivos': IoServer, 
  'Configuración': IoSettings,
  'Crear Compañía': IoCreate,  
  'Listar Compañías': IoList,
  'Crear Transacción': IoAddCircle,
  'finanzas': IoWalletOutline,
  'Listar Transacciones': IoList,
  'Notificaciones de pago': IoFileTrayFullOutline,
  'Tipos de Dispositivos': IoList,
  'Modelos de Dispositivos': IoHardwareChipOutline,
  'Fabricantes': FaIndustry,
  'Almacenes': FaWarehouse,
  'Bancos': IoCard,
  'Servicios': IoWalletOutline,
  'Tarifa de Servicios': IoPricetagOutline,
  'Usuarios': IoPeople,
  'Mi compañia': SiHomebridge,
};

export interface Menu {
  id: number;
  name: string;
  visual_name?: string;
  patch?: string;
  icon: string;
  status?: boolean;
  parent_id?: string | null;
  required_permission?: string[];
  required_roles?: string[];
  children?: Menu[];
}

const MenuItem: React.FC<{ menu: Menu }> = ({ menu }) => {
  const pathname = usePathname();

  // 1. Definir normalizePath primero
  const normalizePath = (p?: string) => {
    if (!p) return "#";
    return p.startsWith('/') ? p : `/${p}`;
  };

  // 2. Definir isActive, que no tiene dependencias internas
  const isActive = (p?: string) => {
    if (!p) return false;
    const normalizedPath = normalizePath(p);
    // Coincidencia exacta para el link activo (verde sólido)
    return pathname === normalizedPath;
  };

  // 3. Definir isChildActive, que depende de isActive
  const isChildActive = (m: Menu): boolean => {
    if (isActive(m.patch)) return true;
    if (m.children) {
      return m.children.some(isChildActive);
    }
    return false;
  };

  // 4. Inicializar el estado usando la función ya definida
  const [isOpen, setIsOpen] = useState(() => menu.children?.some(isChildActive) || false);

  const Icon = iconMap[menu.name] || IoList;

  if (menu.children && menu.children.length > 0) {
    // Lógica corregida para el grupo activo (verde claro)
    const isGroupActive = menu.children.some(child => child.patch && pathname.startsWith(normalizePath(child.patch)));

    return (
      <div>
        <button
          onClick={() => setIsOpen(!isOpen)}
          className={clsx(
            'flex w-full items-center justify-between p-3 text-sm font-medium rounded-md transition-colors',
            {
              // Estilo para el grupo cuando un hijo está activo, pero el grupo no es el link en sí
              'bg-green-50 text-green-600': isGroupActive,
              'text-gray-700 hover:bg-green-100 hover:text-green-600': !isGroupActive,
            }
          )}
        >
          <div className="flex items-center">
            <Icon className="w-6 h-6 mr-3" />
            <span>{menu.name}</span>
          </div>
          <FaChevronDown className={clsx('w-4 h-4 transition-transform', { 'rotate-180': isOpen })} />
        </button>
        {isOpen && (
          <div className="pl-6 mt-1 space-y-1">
            {menu.children.map((subLink) => (
              <MenuItem key={subLink.id} menu={subLink} />
            ))}
          </div>
        )}
      </div>
    );
  }

  const isLinkActive = isActive(menu.patch);
  return (
    <Link
      key={menu.id}
      href={normalizePath(menu.patch)}
      className={clsx(
        'flex items-center p-3 text-sm font-medium rounded-md transition-colors',
        // Estilo para el link activo (verde sólido)
        { 'bg-green-500 text-white': isLinkActive, 'text-gray-600 hover:bg-green-100 hover:text-green-600': !isLinkActive }
      )}
    >
      <Icon className="w-6 h-6 mr-3" />
      <span>{menu.name}</span>
    </Link>
  );
};

const MenuItems = () => {
  const { permissions } = useAuth();
  const { roles } = useAuthStore();

  const canViewMenuItem = (item: Menu): boolean => {
    const { required_permission, required_roles } = item;

    const noPermissionsRequired = !required_permission || required_permission.length === 0;
    const noRolesRequired = !required_roles || required_roles.length === 0;

    if (noPermissionsRequired && noRolesRequired) {
      return true;
    }

    const hasRequiredRole = required_roles && roles ? required_roles.some(role => roles.includes(role)) : false;
    if (hasRequiredRole) {
      return true;
    }

    const hasRequiredPermission = required_permission && permissions ? required_permission.some(p => permissions.includes(p)) : false;
    if (hasRequiredPermission) {
      return true;
    }

    return false;
  };

  const filterMenu = (menu: Menu[]): Menu[] => {
    return menu
      .filter(canViewMenuItem)
      .map(item => {
        if (item.children) {
          const filteredChildren = filterMenu(item.children);
          return { ...item, children: filteredChildren };
        }
        return item;
      })
      .filter(item => {
        return !item.children || item.children.length > 0;
      });
  };

  const filteredMenu = filterMenu(AppMenu);

  return (
    <>
      {filteredMenu.map((menu) => (
        <MenuItem key={menu.id} menu={menu} />
      ))}
    </>
  );
};

export default MenuItems;