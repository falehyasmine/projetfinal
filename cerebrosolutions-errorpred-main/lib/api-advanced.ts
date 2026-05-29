/**
 * Exemple d'extensions avancées du client API
 * Optionnel - Pour une utilisation productionX
 */

import { apiClient, FetchOptions } from './api-client';

// ============ 1. Retry Logic (Réessai automatique) ============
export async function requestWithRetry<T>(
  endpoint: string,
  options: FetchOptions = {},
  maxRetries: number = 3,
): Promise<T> {
  let lastError;

  for (let i = 0; i < maxRetries; i++) {
    try {
      return await apiClient.get<T>(endpoint, options);
    } catch (error: any) {
      lastError = error;
      // Ne réessayer que sur erreurs réseau ou 5xx
      if (error.status && error.status < 500) {
        throw error; // Ne pas réessayer les erreurs client
      }
      if (i < maxRetries - 1) {
        // Délai exponentiel: 100ms, 200ms, 400ms
        await new Promise(resolve => 
          setTimeout(resolve, 100 * Math.pow(2, i))
        );
      }
    }
  }

  throw lastError;
}

// ============ 2. Cache côté client ============
const apiCache = new Map<string, { data: any; timestamp: number }>();
const CACHE_DURATION = 5 * 60 * 1000; // 5 minutes

export async function requestWithCache<T>(
  endpoint: string,
  options: FetchOptions = {},
): Promise<T> {
  const cacheKey = `${endpoint}:${JSON.stringify(options)}`;
  const cached = apiCache.get(cacheKey);

  if (cached && Date.now() - cached.timestamp < CACHE_DURATION) {
    return cached.data;
  }

  try {
    const data = await apiClient.get<T>(endpoint, options);
    apiCache.set(cacheKey, { data, timestamp: Date.now() });
    return data;
  } catch (error) {
    // Retourner le cache même expiré en cas d'erreur
    if (cached) {
      console.warn(`Using stale cache for ${endpoint}`);
      return cached.data;
    }
    throw error;
  }
}

// ============ 3. Authentification automatique (refresh token) ============
export async function requestWithAutoRefresh<T>(
  endpoint: string,
  options: FetchOptions = {},
): Promise<T> {
  try {
    return await apiClient.request<T>(endpoint, options);
  } catch (error: any) {
    // Si 401 (token expiré), essayer de refresh
    if (error.status === 401) {
      try {
        await apiClient.post('/auth/refresh');
        // Réessayer la requête originale
        return await apiClient.request<T>(endpoint, options);
      } catch (refreshError) {
        // Rediriger vers login
        if (typeof window !== 'undefined') {
          window.location.href = '/login';
        }
        throw refreshError;
      }
    }
    throw error;
  }
}

// ============ 4. Intercepteur de requête ============
export function addRequestInterceptor(
  callback: (config: FetchOptions) => FetchOptions
) {
  // À implémenter dans api-client.ts
  // Permet de modifier les requêtes avant envoi
}

// ============ 5. Intercepteur de réponse ============
export function addResponseInterceptor(
  callback: (response: any) => any
) {
  // À implémenter dans api-client.ts
  // Permet de traiter les réponses
}

// ============ 6. Logger les requêtes ============
export function enableApiLogging(enabled: boolean = true) {
  if (!enabled || typeof window === 'undefined') return;

  // Intercepter fetch
  const originalFetch = window.fetch;
  window.fetch = async (resource: string | Request, config?: RequestInit) => {
    console.group(`📡 API Request: ${resource}`);
    console.log('Method:', config?.method || 'GET');
    console.log('Headers:', config?.headers);
    console.log('Body:', config?.body);
    
    const response = await originalFetch(resource, config);
    const clone = response.clone();
    const data = await clone.json().catch(() => null);
    
    console.log('Status:', response.status);
    console.log('Response:', data);
    console.groupEnd();
    
    return response;
  };
}

// ============ 7. Queue des requêtes (limite de parallélisation) ============
let requestQueue: Array<() => Promise<any>> = [];
let activeRequests = 0;
const MAX_PARALLEL_REQUESTS = 6;

export async function requestWithQueue<T>(
  endpoint: string,
  options: FetchOptions = {},
): Promise<T> {
  return new Promise((resolve, reject) => {
    const execute = async () => {
      activeRequests++;
      try {
        const result = await apiClient.request<T>(endpoint, options);
        resolve(result);
      } catch (error) {
        reject(error);
      } finally {
        activeRequests--;
        processQueue();
      }
    };

    if (activeRequests < MAX_PARALLEL_REQUESTS) {
      execute();
    } else {
      requestQueue.push(execute);
    }
  });
}

function processQueue() {
  while (requestQueue.length > 0 && activeRequests < MAX_PARALLEL_REQUESTS) {
    const fn = requestQueue.shift();
    fn?.();
  }
}

// ============ 8. Exemple d'utilisation complet ============
/*
// Importer les utilitaires
import { 
  requestWithRetry,
  requestWithCache,
  requestWithAutoRefresh,
  enableApiLogging,
} from '@/lib/api-advanced';

// Activer le logging
enableApiLogging(true);

// Utiliser dans un composant
const alerts = await requestWithRetry('/alerts', {}, 3);

// Ou avec cache
const sensors = await requestWithCache('/sensors/latest');

// Ou avec auto-refresh token
const user = await requestWithAutoRefresh('/auth/me');
*/
