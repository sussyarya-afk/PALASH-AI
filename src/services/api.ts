/**
 * Credentialed requests to the teacher backend. Leave VITE_API_BASE_URL
 * unset to run the frontend-only demonstration.
 */

const configuredUrl = import.meta.env.VITE_API_BASE_URL?.trim();
const API_BASE_URL = configuredUrl ? configuredUrl.replace(/\/$/, '') : null;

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
 * Base JSON request wrapper.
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
    credentials: 'include',
    headers: {
      'Content-Type': 'application/json',
      ...options?.headers,
    },
  });

  const data = response.status === 204 ? null : await response.json().catch(() => {
    if (response.ok) throw new Error('The teacher API returned an unexpected response.');
    return null;
  });

  return {
    data,
    status: response.status,
    ok: response.ok,
    message: typeof data?.detail === 'string' ? data.detail : data?.message,
  };
}

export async function backendJson<T>(path: string, method = 'GET', body?: unknown): Promise<T> {
  const result = await apiRequest<T>(path, { method, body: body === undefined ? undefined : JSON.stringify(body) });
  if (!result.ok) throw new Error(result.message || `Request failed (${result.status}). Check the submitted values and try again.`);
  return result.data;
}

export async function backendAudio(path: string, revision: number): Promise<Blob> {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    method: 'POST',
    credentials: 'include',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ revision }),
  });
  if (!response.ok) {
    const failure = await response.json().catch(() => null);
    throw new Error(failure?.detail || 'Narration could not be generated.');
  }
  return response.blob();
}
