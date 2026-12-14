'use client';

import React from 'react';
import { Card, cn } from '@nextui-org/react';
import Image from 'next/image';

interface Service {
  id: string;
  name: string;
  description?: string;
}

interface ServiceCardProps {
  service: Service;
  isSelected: boolean;
  onChange: (serviceId: string) => void;
}

export const ServiceCard: React.FC<ServiceCardProps> = ({ service, isSelected, onChange }) => {
  const CheckIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg
      aria-hidden="true"
      fill="none"
      focusable="false"
      height="1em"
      role="presentation"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={3}
      viewBox="0 0 24 24"
      width="1em"
      {...props}
    >
      <polyline points="20 6 9 17 4 12" />
    </svg>
  );

  return (
    <div 
      onClick={() => onChange(service.id)}
      className={cn(
        "relative p-1 rounded-lg transition-all cursor-pointer",
        "w-full", // Dimensiones fijas: ancho completo y altura fija
        isSelected ? "border-2 border-green-500" : "border-2 border-transparent hover:border-gray-200"
      )}
    >
      <Card className="p-2 -pb-6  rounded-md shadow-none"> {/* h-full para ocupar toda la altura */}
        <div className="flex items-center space-x-3"> {/* items-start y h-full */}
          {/* Checkbox personalizado */}
          <div className={cn(
            "flex items-center border-2 rounded-sm transition-all",
            isSelected 
              ? "border-green-500 bg-green-500"
              : "border-gray-300"
          )}>
            {isSelected && <CheckIcon className="w-3 h-3 text-white" />}
          </div>

          {/* Avatar personalizado con Next.js Image */}
          <div className="flex items-center gap-3 "> {/* flex-1 y min-w-0 para manejo de overflow */}
            <div className="rounded-full border-2 border-gray-200 bg-gray-100 p-1 overflow-hidden ">
              <Image 
                src="/favicon.ico"
                alt="MovilPlay Logo"
                width={50}
                height={32}
                className="object-contain"
                unoptimized
              />
            </div>
            
            <div className="flex flex-col  min-w-0 justify-start"> {/* justify-start para alinear arriba */}
              <span className="font-medium text-gray-800 text-sm leading-tight mb-1 truncate">{service.name}</span>
              <span className="text-xs text-gray-600 line-clamp-3 leading-tight">{service.description}</span> {/* line-clamp-3 para máximo 3 líneas */}
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
};