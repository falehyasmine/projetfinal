// Configuration du système d'escalade des alertes
// Temps en minutes avant escalade au niveau supérieur

export interface EscalationLevel {
  level: number
  name: string
  delayMinutes: number
  notifyRoles: string[]
  color: string
  bgColor: string
}

export const ESCALATION_CONFIG: EscalationLevel[] = [
  {
    level: 0,
    name: 'Technicien',
    delayMinutes: 0,
    notifyRoles: ['TECHNICIEN'],
    color: 'text-status-ok',
    bgColor: 'bg-status-ok/10',
  },
  {
    level: 1,
    name: 'Superviseur',
    delayMinutes: 5,
    notifyRoles: ['SUPERVISEUR'],
    color: 'text-status-warning',
    bgColor: 'bg-status-warning/10',
  },
  {
    level: 2,
    name: 'Administrateur',
    delayMinutes: 15,
    notifyRoles: ['ADMIN', 'SUPER_ADMIN'],
    color: 'text-status-critical',
    bgColor: 'bg-status-critical/10',
  },
]

// Calcule le niveau d'escalade en fonction du temps écoulé
export function getEscalationLevel(createdAt: string | Date): EscalationLevel {
  const created = new Date(createdAt)
  const now = new Date()
  const diffMinutes = Math.floor((now.getTime() - created.getTime()) / 60000)

  // Trouver le niveau d'escalade approprié (du plus haut au plus bas)
  for (let i = ESCALATION_CONFIG.length - 1; i >= 0; i--) {
    if (diffMinutes >= ESCALATION_CONFIG[i].delayMinutes) {
      return ESCALATION_CONFIG[i]
    }
  }

  return ESCALATION_CONFIG[0]
}

// Calcule le temps restant avant la prochaine escalade
export function getTimeToNextEscalation(createdAt: string | Date): {
  minutes: number
  nextLevel: EscalationLevel | null
} {
  const created = new Date(createdAt)
  const now = new Date()
  const diffMinutes = Math.floor((now.getTime() - created.getTime()) / 60000)

  const currentLevel = getEscalationLevel(createdAt)
  const currentIndex = ESCALATION_CONFIG.findIndex(l => l.level === currentLevel.level)
  
  // Si on est au dernier niveau, pas de prochaine escalade
  if (currentIndex >= ESCALATION_CONFIG.length - 1) {
    return { minutes: -1, nextLevel: null }
  }

  const nextLevel = ESCALATION_CONFIG[currentIndex + 1]
  const minutesToNext = nextLevel.delayMinutes - diffMinutes

  return {
    minutes: Math.max(0, minutesToNext),
    nextLevel,
  }
}

// Vérifie si une alerte doit être notifiée à un rôle spécifique
export function shouldNotifyRole(createdAt: string | Date, role: string): boolean {
  const level = getEscalationLevel(createdAt)
  return level.notifyRoles.includes(role)
}

// Formate le temps écoulé depuis la création
export function formatElapsedTime(createdAt: string | Date): string {
  const created = new Date(createdAt)
  const now = new Date()
  const diffMs = now.getTime() - created.getTime()
  const diffMins = Math.floor(diffMs / 60000)
  const diffHours = Math.floor(diffMins / 60)

  if (diffMins < 1) return 'À l\'instant'
  if (diffMins < 60) return `${diffMins} min`
  if (diffHours < 24) return `${diffHours}h ${diffMins % 60}min`
  return `${Math.floor(diffHours / 24)}j ${diffHours % 24}h`
}
