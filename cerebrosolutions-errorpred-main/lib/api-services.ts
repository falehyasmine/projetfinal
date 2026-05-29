/**
 * Services API pour chaque domaine
 * Utilise le client API centralisé
 */

import { apiClient } from './api-client';
import { API_ENDPOINTS } from './api-config';

// ============ Auth ============
export const authService = {
  login: async (email: string, password: string) => {
    return apiClient.post(API_ENDPOINTS.auth.login, {
      email,
      password,
    });
  },

  logout: async () => {
    return apiClient.post(API_ENDPOINTS.auth.logout);
  },

  refresh: async () => {
    return apiClient.post(API_ENDPOINTS.auth.refresh);
  },

  getMe: async () => {
    return apiClient.get(API_ENDPOINTS.auth.me);
  },
};

// ============ Users ============
export const usersService = {
  list: async () => {
    return apiClient.get(API_ENDPOINTS.users.list);
  },

  create: async (userData: any) => {
    return apiClient.post(API_ENDPOINTS.users.create, userData);
  },

  getById: async (id: string) => {
    return apiClient.get(API_ENDPOINTS.users.getById(id));
  },

  update: async (id: string, userData: any) => {
    return apiClient.patch(API_ENDPOINTS.users.update(id), userData);
  },

  delete: async (id: string) => {
    return apiClient.delete(API_ENDPOINTS.users.delete(id));
  },
};

// ============ Alerts ============
export const alertsService = {
  list: async (statut?: string) => {
    const endpoint = statut ? `${API_ENDPOINTS.alerts.list}?statut=${statut}` : API_ENDPOINTS.alerts.list;
    return apiClient.get(endpoint);
  },

  create: async (alertData: any) => {
    return apiClient.post(API_ENDPOINTS.alerts.create, alertData);
  },

  getById: async (id: string) => {
    return apiClient.get(API_ENDPOINTS.alerts.getById(id));
  },

  acquitter: async (id: string) => {
    return apiClient.patch(API_ENDPOINTS.alerts.acquitter(id));
  },

  demarrer: async (id: string) => {
    return apiClient.patch(API_ENDPOINTS.alerts.demarrer(id));
  },

  terminer: async (id: string) => {
    return apiClient.patch(API_ENDPOINTS.alerts.terminer(id));
  },

  checkEscalade: async () => {
    return apiClient.get(API_ENDPOINTS.alerts.escalade);
  },

  getKpis: async (machineName?: string) => {
    const endpoint = machineName 
      ? `${API_ENDPOINTS.alerts.kpis}?machineName=${machineName}` 
      : API_ENDPOINTS.alerts.kpis;
    return apiClient.get(endpoint);
  },
};

// ============ Sensors ============
export const sensorsService = {
  list: async () => {
    return apiClient.get(API_ENDPOINTS.sensors.list);
  },

  create: async (sensorData: any) => {
    return apiClient.post(API_ENDPOINTS.sensors.create, sensorData);
  },

  getLatest: async () => {
    return apiClient.get(API_ENDPOINTS.sensors.latest);
  },

  getDashboardStats: async () => {
    return apiClient.get(API_ENDPOINTS.sensors.dashboardStats);
  },

  getByMachine: async (name: string) => {
    return apiClient.get(API_ENDPOINTS.sensors.byMachine(name));
  },
};
