'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname, useParams } from 'next/navigation';
import { companyIDRouters } from '../../routers/companyIDRouters';

export const CompanyNavTabs = () => {
  const pathname = usePathname();
  const params = useParams();
  const { id } = params;

  const basePath = `/companies/list/${id}`;

  return (
    <div className="bg-white rounded-lg shadow-md my-6">
      <nav className="flex min-w-0 overflow-x-auto border-b border-gray-200">
        {companyIDRouters.map((tab) => {
          // Construye el href sin la barra final para una comparación más robusta
          const cleanTabPath = tab.path.endsWith('/') ? tab.path.slice(0, -1) : tab.path;
          const href = `${basePath}/${cleanTabPath}`;

          // La pestaña está activa si la ruta actual es exactamente el href o una sub-ruta de este.
          const isActive = pathname === href || pathname.startsWith(`${href}/`);
          const Icon = tab.icon;

          return (
            <Link
              href={href}
              key={tab.name}
              className={`flex shrink-0 items-center whitespace-nowrap px-4 py-3 text-sm font-medium border-b-2 -mb-px hover:text-lime-600 transition-colors duration-200 ${
                isActive
                  ? 'border-green-600 text-black bg-lime font-semibold rounded-t-lg'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              <Icon className="mr-2 h-5 w-5 " />
              <span>{tab.name}</span>
            </Link>
          );
        })}
      </nav>
    </div>
  );
};
