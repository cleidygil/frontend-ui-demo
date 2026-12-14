'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/app/context/auth-context';
import { Spinner } from '@/components/Spinner';

export default function MyCompanyPage() {
  const router = useRouter();
  const { user } = useAuth();

  useEffect(() => {
    if (user?.company_id) {
      console.log('Redirigiendo a la página de la compañía con ID:', user.company_id);
      router.replace(`/companies/list/${user.company_id}`);
    } else if (user && !user.company_id) {
      // Si el usuario no tiene company_id, redirigir a la lista de compañías
      router.replace('/companies/list');
    }
  }, [user, router]);

  return (
    <div className="flex justify-center items-center min-h-screen">
      <Spinner />
    </div>
  );
}
