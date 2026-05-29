/**
 * Types TypeScript pour la liaison Backend-Frontend
 * Définit tous les types utilisés par les services API
 */

// ============ Auth Types ============
export interface LoginRequest {
  email: string;
  password: string;
}

export interface AuthResponse {
  ok: boolean;
  user: AuthUser;
  accessToken: string;
  refreshToken?: string;
}

export interface AuthUser {
  id: string;
  email: string;
  role: 'OPERATEUR' | 'TECHNICIEN' | 'SUPERVISEUR' | 'ADMIN' | 'SUPER_ADMIN';
  nom: string;
  prenom: string;
  poste?: string;
  ligneAffectee?: string;
  createdAt?: string;
  updatedAt?: string;
}

// ============ Alert Types ============
export type AlertStatus = 'NOUVEAU' | 'ACQUITTE' | 'EN_COURS' | 'TERMINE' | 'ESCALADE';
export type AlertSeverity = 'CRITIQUE' | 'MAJEURE' | 'MINEURE' | 'INFO';

export interface Alert {
  id: string;
  titre: string;
  description: string;
  machine: string;
  type: 'VIBRATION' | 'TEMPERATURE' | 'VITESSE' | 'AUTRE';
  severite: AlertSeverity;
  statut: AlertStatus;
  operateurId: string;
  operateur?: AuthUser;
  technicienId?: string;
  technicien?: AuthUser;
  dateDebut: Date;
  dateFin?: Date;
  tpsIntervention?: number; // en minutes
  causes?: string;
  actions?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface CreateAlertRequest {
  titre: string;
  description: string;
  machine: string;
  type: 'VIBRATION' | 'TEMPERATURE' | 'VITESSE' | 'AUTRE';
  severite: AlertSeverity;
}

export interface UpdateAlertRequest {
  statut?: AlertStatus;
  description?: string;
  causes?: string;
  actions?: string;
}

export interface AlertKPI {
  total: number;
  nouveau: number;
  acquitte: number;
  enCours: number;
  termine: number;
  escalade: number;
  tpsMoyenIntervention: number;
  severiteCritique: number;
  severiteMajeure: number;
  derniers24h: number;
}

// ============ Sensor Types ============
export interface SensorData {
  id: string;
  machine: string;
  type: 'TEMPERATURE' | 'VIBRATION' | 'RPM' | 'ACCELERATION' | 'AUTRE';
  valeur: number;
  unite: string;
  capteurId: string;
  timestamp: Date;
  createdAt: Date;
}

export interface CreateSensorRequest {
  machine: string;
  type: 'TEMPERATURE' | 'VIBRATION' | 'RPM' | 'ACCELERATION' | 'AUTRE';
  valeur: number;
  unite: string;
  capteurId: string;
}

// ============ User Types ============
export interface User {
  id: string;
  email: string;
  role: 'OPERATEUR' | 'TECHNICIEN' | 'SUPERVISEUR' | 'ADMIN' | 'SUPER_ADMIN';
  nom: string;
  prenom: string;
  poste?: string;
  ligneAffectee?: string;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface CreateUserRequest {
  email: string;
  password: string;
  role: string;
  nom: string;
  prenom: string;
  poste?: string;
  ligneAffectee?: string;
}

export interface UpdateUserRequest {
  email?: string;
  nom?: string;
  prenom?: string;
  poste?: string;
  ligneAffectee?: string;
  isActive?: boolean;
}

// ============ API Response Wrapper ============
export interface ApiSuccessResponse<T> {
  ok: true;
  data: T;
  message?: string;
}

export interface ApiErrorResponse {
  ok: false;
  error: string;
  message?: string;
  statusCode: number;
}

export type ApiResponse<T> = ApiSuccessResponse<T> | ApiErrorResponse;

// ============ Pagination ============
export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}

export interface PaginationParams {
  page?: number;
  pageSize?: number;
  sortBy?: string;
  order?: 'ASC' | 'DESC';
}

// ============ Gateway WebSocket Types ============
export interface WebSocketMessage<T = any> {
  type: string;
  data: T;
  timestamp: number;
}

export interface AlertUpdate extends WebSocketMessage<Alert> {
  type: 'ALERT_CREATED' | 'ALERT_UPDATED' | 'ALERT_DELETED';
}

export interface SensorUpdate extends WebSocketMessage<SensorData> {
  type: 'SENSOR_DATA';
}

// ============ Error Types ============
export interface ApiError extends Error {
  status?: number;
  data?: any;
  originalError?: Error;
}

export function isApiError(error: any): error is ApiError {
  return error instanceof Error && 'status' in error;
}

// ============ Utility Types ============
export type Nullable<T> = T | null;
export type Optional<T> = T | undefined;

export type DeepPartial<T> = {
  [P in keyof T]?: DeepPartial<T[P]>;
};

export type DeepReadonly<T> = {
  readonly [P in keyof T]: DeepReadonly<T[P]>;
};
