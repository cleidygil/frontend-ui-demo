'use client';

import React from 'react';
import PaymentsTable from '@/app/transactions/components/PaymentsTable';

export default function PaymentsList() {
  return (
    <div className="bg-white p-6 rounded-lg shadow-sm">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Pagos SNP</h1>
        <p className="text-gray-600 mt-2">Lista de pagos procesados por el sistema SNP</p>
      </div>
      
      <PaymentsTable />
    </div>
  );
}