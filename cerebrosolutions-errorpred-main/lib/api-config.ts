/**
 * Configuration centralisée de l'API
 * Connecte le frontend Next.js avec le backend NestJS
 */

// URL de base de l'API backend
export const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000';

// Préfixe API
export const API_VERSION = 'v1';

// Endpoints principaux
export const API_ENDPOINTS = {
  // Authentication
  auth: {
    login: '/auth/login',
    logout: '/auth/logout',
    refresh: '/auth/refresh',
    me: '/auth/me',
  },

  // Users
  users: {
    list: '/users',
    create: '/users',
    getById: (id: string) => `/users/${id}`,
    update: (id: string) => `/users/${id}`,
    delete: (id: string) => `/users/${id}`,
  },

  // Alerts
  alerts: {
    list: '/alerts',
    create: '/alerts',
    getById: (id: string) => `/alerts/${id}`,
    acquitter: (id: string) => `/alerts/${id}/acquitter`,
    demarrer: (id: string) => `/alerts/${id}/demarrer`,
    terminer: (id: string) => `/alerts/${id}/terminer`,
    escalade: '/alerts/escalade/check',
    kpis: '/alerts/kpis',
  },

  // Sensors
  sensors: {
    list: '/sensors',
    create: '/sensors',
    latest: '/sensors/latest',
    dashboardStats: '/sensors/dashboard-stats',
    byMachine: (name: string) => `/sensors/machine/${name}`,
  },

  // Gateway/WebSocket
  gateway: {
    connect: '/gateway',
  },
} as const;

// Timeouts
export const API_TIMEOUTS = {
  default: 30000, // 30 secondes
  upload: 60000, // 60 secondes
  realtime: 5000, // 5 secondes pour les données temps réel
} as const;

// Réponse standardisée
export interface ApiResponse<T = any> {
  ok?: boolean;
  data?: T;
  error?: string;
  message?: string;
  statusCode?: number;
}
