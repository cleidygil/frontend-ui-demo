import React from 'react';

const StatCard = ({ title, value, subtitle, icon }: { title: string, value: string, subtitle?: string, icon: React.ReactNode }) => (
  <div className="bg-white p-4 rounded-lg shadow-md flex items-center">
    <div className="bg-green-100 p-3 rounded-full mr-4">{icon}</div>
    <div>
      <p className="text-gray-500 text-sm">{title}</p>
      <p className="text-xl  font-bold text-gray-800">{value}</p>
      {subtitle && <p className="text-gray-400 text-xs">{subtitle}</p>}
    </div>
  </div>
);

export default StatCard;
