'use client';
import React from 'react';
import clsx from 'clsx';

interface Props {
  /** 1-based index del paso activo */
  current: number;
  /** Etiquetas de cada paso */
  labels: string[];
}

const StepProgressBar: React.FC<Props> = ({ current, labels }) => {
  return (
    <div className="flex flex-col md:flex-row items-start md:gap-6 select-none">
      {labels.map((label, idx) => {
        const step = idx + 1;
        const active = step === current;
        const completed = step < current;
        const isLast = idx === labels.length ;

        return (
          <div key={label} className="flex flex-col items-center">
            <div className="flex items-center gap-2">
              {/* círculo */}
              <div
                className={clsx(
                  'h-9 w-9 rounded-full text-xs font-bold flex items-center justify-center',
                  active || completed ? 'bg-green-500 text-white' : 'bg-gray-500 text-white'
                )}
              >
                {step}
              </div>

              {/* barra hacia la derecha (no para el último paso) */}
              {!isLast && (
                <div
                  className={clsx(
                    'w-48 h-3 rounded',
                    completed ? 'bg-green-500' : 'bg-gray-300'
                  )}
                />
              )}
            </div>
            <span
              className={clsx(
                'mt-2 text-sm font-medium',
                active ? 'text-green-500' : 'text-gray-500'
              )}
            >
              {label}
            </span>
          </div>
        );
      })}
    </div>
  );
};

export default StepProgressBar;