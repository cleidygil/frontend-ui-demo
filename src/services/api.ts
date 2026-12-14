import { requestDemoApi } from "./demoApi";

type ApiClientOptions = RequestInit & {
  params?: Record<string, string | number | boolean>; // Parámetros tipo Axios
};

// Legacy screens consume endpoint-specific JSON responses without shared DTOs.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const createApiClient = <T = any>() =>
  (endpoint: string, options: ApiClientOptions = {}): Promise<T> =>
    requestDemoApi<T>(endpoint, options);

export const useApiClient = () => createApiClient();
