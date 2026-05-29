export type Role = 'SUPER_ADMIN' | 'ADMIN' | 'SUPERVISEUR' | 'TECHNICIEN'

export const PERMISSIONS = {

  SUPER_ADMIN: {
    label: 'Super Admin',
    color: 'text-red-600',
    bg:    'bg-red-50 border-red-200',

    // Gestion utilisateurs
    canAddAdmin:             true,
    canEditAdmin:            true,
    canDeleteAdmin:          true,
    canAddTechnicien:        true,
    canEditTechnicien:       true,
    canDeleteTechnicien:     true,
    canAddSuperviseur:       true,
    canEditSuperviseur:      true,
    canDeleteSuperviseur:    true,
    canVoirUsers:            true,

    // Configuration usine
    canAddLigneProduction:   true,
    canEditLigneProduction:  true,
    canDeleteLigneProduction: true,
    canAddMachine:           true,
    canEditMachine:          true,
    canDeleteMachine:        true,
    canDefinirTypeMachine:   true,
    canAddFailureCode:       true,
    canEditFailureCode:      true,
    canDeleteFailureCode:    true,
    canVoirFailureCodes:     true,

    // Rapports et KPI
    canVoirRapports:         true,
    canVoirKPI:              true,
    canVoirAnalytics:        true,
    canExporterRapports:     true,
    canParametrerEscalade:   true,

    // Alertes
    canVoirAlertes:          true,
    canGererAlertes:         true,
    canVoirTechnicien:       true,

    // Interventions
    canVoirInterventions:    true,
    canGererInterventions:   true,
    canSaisirResolution:     true,
    canArreterTimer:         true,

    // Machines
    canVoirMachines:         true,
    canVoirHistoriqueMachine: true,

    // Profil & Settings
    canVoirProfil:           true,  // Modifier son mot de passe
    canVoirSettings:         true,  // Paramètres système (escalade, etc.)
    
    // Autres
    canVoirAssistant:        true,
    canVoirIntelligentControl: true,
  },

  ADMIN: {
    label: 'Admin',
    color: 'text-amber-600',
    bg:    'bg-amber-50 border-amber-200',

    // Gestion utilisateurs (pas les admins)
    canAddAdmin:             false,
    canEditAdmin:            false,
    canDeleteAdmin:          false,
    canAddTechnicien:        true,
    canEditTechnicien:       true,
    canDeleteTechnicien:     true,
    canAddSuperviseur:       true,
    canEditSuperviseur:      true,
    canDeleteSuperviseur:    true,
    canVoirUsers:            true,

    // Configuration usine
    canAddLigneProduction:   true,
    canEditLigneProduction:  true,
    canDeleteLigneProduction: true,
    canAddMachine:           true,
    canEditMachine:          true,
    canDeleteMachine:        true,
    canDefinirTypeMachine:   true,
    canAddFailureCode:       true,
    canEditFailureCode:      true,
    canDeleteFailureCode:    true,
    canVoirFailureCodes:     true,

    // Rapports et KPI
    canVoirRapports:         true,
    canVoirKPI:              true,
    canVoirAnalytics:        true,
    canExporterRapports:     true,
    canParametrerEscalade:   false,

    // Alertes
    canVoirAlertes:          true,
    canGererAlertes:         true,
    canVoirTechnicien:       true,

    // Interventions
    canVoirInterventions:    true,
    canGererInterventions:   true,
    canSaisirResolution:     true,
    canArreterTimer:         true,

    // Machines
    canVoirMachines:         true,
    canVoirHistoriqueMachine: true,

    // Profil & Settings
    canVoirProfil:           true,  // Modifier son mot de passe
    canVoirSettings:         false, // Paramètres système
    
    // Autres
    canVoirAssistant:        true,
    canVoirIntelligentControl: true,
  },

  SUPERVISEUR: {
    label: 'Superviseur',
    color: 'text-blue-600',
    bg:    'bg-blue-50 border-blue-200',

    // Gestion utilisateurs - aucun droit
    canAddAdmin:             false,
    canEditAdmin:            false,
    canDeleteAdmin:          false,
    canAddTechnicien:        false,
    canEditTechnicien:       false,
    canDeleteTechnicien:     false,
    canAddSuperviseur:       false,
    canEditSuperviseur:      false,
    canDeleteSuperviseur:    false,
    canVoirUsers:            false,

    // Configuration usine - peut ajouter codes pannes
    canAddLigneProduction:   false,
    canEditLigneProduction:  false,
    canDeleteLigneProduction: false,
    canAddMachine:           false,
    canEditMachine:          false,
    canDeleteMachine:        false,
    canDefinirTypeMachine:   false,
    canAddFailureCode:       true,
    canEditFailureCode:      false,
    canDeleteFailureCode:    false,
    canVoirFailureCodes:     true,

    // Rapports et KPI - lecture seule
    canVoirRapports:         true,
    canVoirKPI:              true,
    canVoirAnalytics:        true,
    canExporterRapports:     true,
    canParametrerEscalade:   false,

    // Alertes - lecture seule
    canVoirAlertes:          true,
    canGererAlertes:         false,
    canVoirTechnicien:       true,

    // Interventions - lecture seule
    canVoirInterventions:    true,
    canGererInterventions:   false,
    canSaisirResolution:     false,
    canArreterTimer:         false,

    // Machines - lecture complète + historique
    canVoirMachines:         true,
    canVoirHistoriqueMachine: true,

    // Profil & Settings
    canVoirProfil:           true,  // Modifier son mot de passe
    canVoirSettings:         false, // Paramètres système
    
    // Autres
    canVoirAssistant:        true,
    canVoirIntelligentControl: false,
  },

  TECHNICIEN: {
    label: 'Technicien',
    color: 'text-green-600',
    bg:    'bg-green-50 border-green-200',

    // Gestion utilisateurs - aucun droit
    canAddAdmin:             false,
    canEditAdmin:            false,
    canDeleteAdmin:          false,
    canAddTechnicien:        false,
    canEditTechnicien:       false,
    canDeleteTechnicien:     false,
    canAddSuperviseur:       false,
    canEditSuperviseur:      false,
    canDeleteSuperviseur:    false,
    canVoirUsers:            false,

    // Configuration usine - peut ajouter codes pannes
    canAddLigneProduction:   false,
    canEditLigneProduction:  false,
    canDeleteLigneProduction: false,
    canAddMachine:           false,
    canEditMachine:          false,
    canDeleteMachine:        false,
    canDefinirTypeMachine:   false,
    canAddFailureCode:       true,
    canEditFailureCode:      false,
    canDeleteFailureCode:    false,
    canVoirFailureCodes:     true,

    // Rapports et KPI - aucun accès
    canVoirRapports:         false,
    canVoirKPI:              false,
    canVoirAnalytics:        false,
    canExporterRapports:     false,
    canParametrerEscalade:   false,

    // Alertes - réception et visualisation
    canVoirAlertes:          true,
    canGererAlertes:         true,
    canVoirTechnicien:       true,

    // Interventions - gestion complète
    canVoirInterventions:    true,
    canGererInterventions:   true,
    canSaisirResolution:     true,
    canArreterTimer:         true,

    // Machines - lecture seulement
    canVoirMachines:         true,
    canVoirHistoriqueMachine: false,

    // Profil & Settings
    canVoirProfil:           true,  // Modifier son mot de passe
    canVoirSettings:         false, // Paramètres système
    
    // Autres
    canVoirAssistant:        true,
    canVoirIntelligentControl: false,
  },

} as const

export const ROUTE_ACCESS: Record<Role, string[]> = {
  SUPER_ADMIN: [
    '/dashboard',
    '/dashboard/real_time_monitoring',
    '/dashboard/alerts',
    //'/dashboard/technician',
    '/dashboard/interventions',
    '/dashboard/machines',
    '/dashboard/analytics',
    '/dashboard/reports',
    '/dashboard/users',
    '/dashboard/production-lines',
    '/dashboard/failure-codes',
    '/dashboard/intelligent-control',
    '/dashboard/settings',
    '/dashboard/assistant',
    '/dashboard/escalade-settings',
  ],
  ADMIN: [
    '/dashboard',
    '/dashboard/real_time_monitoring',
    '/dashboard/alerts',
    //'/dashboard/technician',
    '/dashboard/interventions',
    '/dashboard/machines',
    '/dashboard/analytics',
    '/dashboard/reports',
    '/dashboard/users',
    '/dashboard/production-lines',
    '/dashboard/failure-codes',
    '/dashboard/intelligent-control',
    '/dashboard/settings',
    '/dashboard/assistant',
  ],
  SUPERVISEUR: [
    '/dashboard',
    '/dashboard/real_time_monitoring',
    '/dashboard/alerts',
    '/dashboard/technician',
    '/dashboard/interventions',
    '/dashboard/machines',
    '/dashboard/analytics',
    '/dashboard/reports',
    '/dashboard/failure-codes',
    '/dashboard/settings',
    '/dashboard/assistant',
  ],
  TECHNICIEN: [
    '/dashboard',
    '/dashboard/real_time_monitoring',
    '/dashboard/alerts',
    '/dashboard/technician',
    '/dashboard/interventions',
    '/dashboard/machines',
    '/dashboard/failure-codes',
    '/dashboard/settings',
    '/dashboard/assistant',
  ],
}

// Mapping des routes vers les permissions requises
export const ROUTE_PERMISSIONS: Record<string, keyof typeof PERMISSIONS.SUPER_ADMIN> = {
  '/dashboard/real_time_monitoring': 'canVoirMachines',
  '/dashboard/users': 'canVoirUsers',
  '/dashboard/production-lines': 'canAddLigneProduction',
  '/dashboard/failure-codes': 'canVoirFailureCodes',
  '/dashboard/machines': 'canVoirMachines',
  '/dashboard/reports': 'canVoirRapports',
  '/dashboard/analytics': 'canVoirAnalytics',
  '/dashboard/settings': 'canVoirProfil',
  '/dashboard/assistant': 'canVoirAssistant',
  '/dashboard/intelligent-control': 'canVoirIntelligentControl',
  '/dashboard/technician': 'canVoirTechnicien',
  '/dashboard/alerts': 'canVoirAlertes',
  '/dashboard/interventions': 'canVoirInterventions',
}

export function can(
  role: Role,
  permission: keyof typeof PERMISSIONS.SUPER_ADMIN
): boolean {
  return PERMISSIONS[role]?.[permission] ?? false
}

export function canAccessRoute(role: Role, route: string): boolean {
  return ROUTE_ACCESS[role]?.includes(route) ?? false
}

// Helper pour obtenir les infos du rôle
export function getRoleInfo(role: Role) {
  return {
    label: PERMISSIONS[role].label,
    color: PERMISSIONS[role].color,
    bg: PERMISSIONS[role].bg,
  }
}
