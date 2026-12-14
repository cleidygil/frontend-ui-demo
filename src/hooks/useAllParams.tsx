import { useSearchParams, usePathname, useRouter } from 'next/navigation';

export const useAllParams = () => {
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const router = useRouter();

  const params = new URLSearchParams(Array.from(searchParams.entries()));

  const addParams = (newParams: Record<string, string | number | boolean>) => {
    Object.entries(newParams).forEach(([key, value]) => {
      params.set(key, String(value));
    });
    router.push(`${pathname}?${params.toString()}`);
  };

  const deleteParams = (keys: string[]) => {
    keys.forEach(key => {
      params.delete(key);
    });
    router.push(`${pathname}?${params.toString()}`);
  };

  return {
    params: Object.fromEntries(params.entries()),
    addParams,
    deleteParams,
  };
};
