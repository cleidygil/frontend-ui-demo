"use client";

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from './context/auth-context';
import Loading from '../components/Loading';

export default function Page() {
  const { isAuthenticated } = useAuth();
  const router = useRouter();

  useEffect(() => {
    // No redirigir hasta que el estado de autenticación esté definido.
    if (typeof isAuthenticated === 'undefined') {
      return; // Esperar a que el estado se resuelva
    }

    if (isAuthenticated) {
      router.replace('/dashboard');
    } else {
      router.replace('/auth');
    }
  }, [isAuthenticated, router]);

  return <Loading />;
}
