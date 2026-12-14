"use client";
import React, { useEffect, useState } from 'react';
import { useAuth } from '../context/auth-context';
import { User } from '../auth/interface/User';
import { LuArrowLeft, LuUser } from 'react-icons/lu';
import Link from 'next/link';
// import { useCompaniesStore } from '../store/companies/companiesStore';

const SettingsPage = () => {
  const { user } = useAuth();
  const [userData, setUserData] = useState<User | null>(null);
  // const { companies } = useCompaniesStore();

  useEffect(() => {
    const data = user;
    if (data) {
      let parsedUser: User;
      if (typeof data === 'string') {
        try {
          parsedUser = JSON.parse(data);
        } catch (error) {
          console.error('Error parsing user data:', error);
          return;
        }
      } else {
        parsedUser = data;
      }
      setUserData(parsedUser);
    }
  }, [user]);

  return (
    <div className="p-6 max-w-4xl mx-auto bg-white rounded-lg shadow-md dark:bg-gray-800">
      <div className="flex items-center justify-between mb-4">
        <h1 className="text-2xl font-bold text-gray-800 dark:text-white">Perfil de Usuario</h1>
        <Link href="/dashboard" className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-lime-600 hover:bg-lime-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-lime-500">
          <LuArrowLeft className="-ml-1 mr-2 h-5 w-5" />
          Regresar
        </Link>
      </div>
      {userData ? (
        <div className="flex items-center space-x-4">
          <div className="flex-shrink-0">
            <div className="flex items-center justify-center w-20 h-20 rounded-full bg-lime-600 text-white">
              <LuUser className="h-12 w-12" />
            </div>
          </div>
          <div className="flex-1">
            <h2 className="text-xl font-semibold text-gray-700 dark:text-gray-200">{`${userData.name} ${userData.identification || ''}`}</h2>
            <p className="text-gray-500 dark:text-gray-400">{userData.email}</p>
          </div>
        </div>
      ) : (
        <p className="text-gray-500 dark:text-gray-400">Cargando datos del usuario...</p>
      )}

      <div className="mt-8">
        <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-4">Actualizar Información</h3>
        <form>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="mb-4">
              <label htmlFor="name" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Nombre</label>
              <input
                type="text"
                id="name"
                defaultValue={userData?.name || ''}
                className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-lime-500 focus:border-lime-500 sm:text-sm dark:bg-gray-700 dark:border-gray-600 dark:text-white"
              />
            </div>
            <div className="mb-4">
              <label htmlFor="identification" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Identificación</label>
              <input
                id="identification"
                defaultValue={userData?.identification || ''}
                className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-lime-500 focus:border-lime-500 sm:text-sm dark:bg-gray-700 dark:border-gray-600 dark:text-white"
              />
            </div>
          </div>
          {/* <div className="mb-4">
            <label htmlFor="parent_id" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Parent ID</label>
            <input
              type="text"
              id="parent_id"
              defaultValue={userData?.parent_id || ''}
              readOnly
              className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-lime-500 focus:border-lime-500 sm:text-sm dark:bg-gray-700 dark:border-gray-600 dark:text-white"
            />
          </div> */}
          <div className="mb-4">
            <label htmlFor="email" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Correo Electrónico</label>
            <input
              type="email"
              id="email"
              defaultValue={userData?.email || ''}
              readOnly
              className="mt-1 block w-full px-3 py-2 bg-gray-100 border border-gray-300 rounded-md shadow-sm sm:text-sm dark:bg-gray-600 dark:border-gray-500 dark:text-gray-300"
            />
          </div>
          <button
            type="submit"
            className="px-4 py-2 font-semibold text-white bg-lime-600 rounded-md hover:bg-lime-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-lime-500"
          >
            Guardar Cambios
          </button>
        </form>
      </div>
    </div>
  );
};

export default SettingsPage;