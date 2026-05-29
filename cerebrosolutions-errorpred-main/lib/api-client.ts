/**
 * Client API réutilisable pour appeler le backend
 * Gère les tokens JWT, erreurs, et la communication HTTP
 */

import { API_BASE_URL, API_VERSION, API_TIMEOUTS, ApiResponse } from './api-config';

export interface FetchOptions extends RequestInit {
  timeout?: number;
  stream?: boolean;
}

class ApiClient {
  private baseUrl: string;
  private apiVersion: string;

  constructor(baseUrl: string = API_BASE_URL, apiVersion: string = API_VERSION) {
    this.baseUrl = baseUrl;
    this.apiVersion = apiVersion;
  }

  /**
   * Construit l'URL complète
   */
  private buildUrl(endpoint: string): string {
    const cleanEndpoint = endpoint.startsWith('/') ? endpoint : `/${endpoint}`;
    return `${this.baseUrl}/api/${this.apiVersion}${cleanEndpoint}`;
  }

  /**
   * Récupère le token JWT depuis les cookies
   */
  private getToken(): string | null {
    if (typeof window === 'undefined') return null;
    
    const match = document.cookie.match(/sf_token=([^;]+)/);
    return match ? match[1] : null;
  }

  /**
   * Préparé les headers par défaut
   */
  private getHeaders(options?: RequestInit): HeadersInit {
    const headers = new Headers(options?.headers || {});

    // Ajoute le content-type par défaut
    if (!headers.has('Content-Type')) {
      headers.set('Content-Type', 'application/json');
    }

    // Ajoute le token JWT si disponible
    const token = this.getToken();
    if (token && !headers.has('Authorization')) {
      headers.set('Authorization', `Bearer ${token}`);
    }

    return headers;
  }

  /**
   * Effectue une requête HTTP avec gestion d'erreur
   */
  async request<T = any>(
    endpoint: string,
    options: FetchOptions = {},
  ): Promise<T> {
    const url = this.buildUrl(endpoint);
    const timeout = options.timeout || API_TIMEOUTS.default;

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), timeout);

    try {
      const response = await fetch(url, {
        ...options,
        headers: this.getHeaders(options),
        signal: controller.signal,
      });

      clearTimeout(timeoutId);

      const contentType = response.headers.get('content-type');
      let data: any;

      if (contentType?.includes('application/json')) {
        data = await response.json();
      } else if (options.stream) {
        data = await response.blob();
      } else {
        data = await response.text();
      }

      // Gère les réponses d'erreur
      if (!response.ok) {
        const errorMessage = data?.message || data?.error || `Erreur ${response.status}`;
        const error = new Error(errorMessage);
        (error as any).status = response.status;
        (error as any).data = data;
        throw error;
      }

      return data as T;
    } catch (err) {
      if (err instanceof TypeError && err.message === 'Failed to fetch') {
        throw new Error('Impossible de se connecter au serveur. Vérifiez votre connexion.');
      }

      if (err instanceof DOMException && err.name === 'AbortError') {
        throw new Error(`Requête expirée (timeout: ${timeout}ms)`);
      }

      throw err;
    } finally {
      clearTimeout(timeoutId);
    }
  }

  /**
   * GET
   */
  async get<T = any>(endpoint: string, options?: FetchOptions): Promise<T> {
    return this.request<T>(endpoint, { ...options, method: 'GET' });
  }

  /**
   * POST
   */
  async post<T = any>(endpoint: string, body?: any, options?: FetchOptions): Promise<T> {
    return this.request<T>(endpoint, {
      ...options,
      method: 'POST',
      body: body ? JSON.stringify(body) : undefined,
    });
  }

  /**
   * PATCH
   */
  async patch<T = any>(endpoint: string, body?: any, options?: FetchOptions): Promise<T> {
    return this.request<T>(endpoint, {
      ...options,
      method: 'PATCH',
      body: body ? JSON.stringify(body) : undefined,
    });
  }

  /**
   * PUT
   */
  async put<T = any>(endpoint: string, body?: any, options?: FetchOptions): Promise<T> {
    return this.request<T>(endpoint, {
      ...options,
      method: 'PUT',
      body: body ? JSON.stringify(body) : undefined,
    });
  }

  /**
   * DELETE
   */
  async delete<T = any>(endpoint: string, options?: FetchOptions): Promise<T> {
    return this.request<T>(endpoint, { ...options, method: 'DELETE' });
  }
}

// Instance singleton
export const apiClient = new ApiClient();

export default ApiClient;
