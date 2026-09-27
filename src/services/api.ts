/**
 * PALASH AI — API client abstraction
 *
 * This module is the single integration point between
 * the frontend and the future FastAPI backend.
 *
 * Currently returns mock data — no real HTTP calls are made.
 *
 * Future: set VITE_API_BASE_URL in .env to point at the backend.
 */

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL ?? null;

export const IS_MOCK_MODE = API_BASE_URL === null;

/**
 * Typed API response wrapper.
 */
export interface ApiResponse<T> {
  data: T;
  status: number;
  ok: boolean;
  message?: string;
}

/**
 * Base fetch wrapper — currently unused in mock mode.
 * Kept for future backend integration.
 */
export async function apiRequest<T>(
  path: string,
  options?: RequestInit,
): Promise<ApiResponse<T>> {
  if (IS_MOCK_MODE) {
    throw new Error(
      `[PALASH AI] API call to "${path}" blocked in mock mode. Set VITE_API_BASE_URL to enable real backend.`,
    );
  }

  const url = `${API_BASE_URL}${path}`;
  const response = await fetch(url, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...options?.headers,
    },
  });

  const data = await response.json();

  return {
    data,
    status: response.status,
    ok: response.ok,
    message: data?.message,
  };
}
