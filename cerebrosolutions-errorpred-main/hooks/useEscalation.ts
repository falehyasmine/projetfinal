'use client'

import { useEffect, useState, useCallback, useRef } from 'react'
import { fetchWithRefresh } from '@/app/lib/fetchWithRefresh'
import { type EscalationLevel, ESCALATION_CONFIG } from '@/lib/escalation-config'

export interface EscalatedAlert {
  id: string
  machineName: string
  ligneProduction: string
  priority: 'CRITIQUE' | 'MAJEURE' | 'MINEURE' | 'INFO' | 'ASSISTANCE'
  statut: string
  description: string | null
  createdAt: string
  escalationLevel: EscalationLevel
  timeToNextEscalation: number
  nextEscalationLevel: EscalationLevel | null
  elapsedMinutes: number
  isNew?: boolean
}

interface UseEscalationReturn {
  alerts: EscalatedAlert[]
  alertsByLevel: Record<number, EscalatedAlert[]>
  loading: boolean
  error: string | null
  refresh: () => void
  criticalEscalations: EscalatedAlert[] // Alertes au niveau admin (15+ min)
  warningEscalations: EscalatedAlert[]  // Alertes au niveau superviseur (5-15 min)
}

interface EscalationSettingDto {
  niveau: string
  delaiMinutes: number
}

const NIVEAU_TO_LEVEL: Record<string, number> = {
  TECHNICIEN: 0,
  SUPERVISEUR: 1,
  ADMIN: 2,
}

function buildConfigFromSettings(settings: EscalationSettingDto[]): EscalationLevel[] {
  const config = ESCALATION_CONFIG.map(level => ({ ...level }))

  for (const setting of settings) {
    const level = NIVEAU_TO_LEVEL[setting.niveau]
    if (level === undefined) continue

    const delay = Number(setting.delaiMinutes)
    if (!Number.isFinite(delay)) continue

    const target = config.find(c => c.level === level)
    if (target) target.delayMinutes = delay
  }

  return config
}

function getEscalationLevelFromConfig(createdAt: string | Date, config: EscalationLevel[]): EscalationLevel {
  const created = new Date(createdAt)
  const now = new Date()
  const diffMinutes = Math.floor((now.getTime() - created.getTime()) / 60000)

  for (let i = config.length - 1; i >= 0; i--) {
    if (diffMinutes >= config[i].delayMinutes) {
      return config[i]
    }
  }

  return config[0]
}

function getTimeToNextEscalationFromConfig(
  createdAt: string | Date,
  config: EscalationLevel[],
): { minutes: number; nextLevel: EscalationLevel | null } {
  const created = new Date(createdAt)
  const now = new Date()
  const diffMinutes = Math.floor((now.getTime() - created.getTime()) / 60000)

  const currentLevel = getEscalationLevelFromConfig(createdAt, config)
  const currentIndex = config.findIndex(l => l.level === currentLevel.level)

  if (currentIndex >= config.length - 1) {
    return { minutes: -1, nextLevel: null }
  }

  const nextLevel = config[currentIndex + 1]
  const minutesToNext = nextLevel.delayMinutes - diffMinutes

  return {
    minutes: Math.max(0, minutesToNext),
    nextLevel,
  }
}

// Mapper les niveaux d'escalade vers les valeurs de l'enum backend
function mapLevelToBackendNiveau(level: number): string {
  switch (level) {
    case 0: return 'TECHNICIEN'
    case 1: return 'SUPERVISEUR'
    case 2: return 'ADMIN'
    default: return 'TECHNICIEN'
  }
}

export function useEscalation(userRole: string, pollInterval = 10000): UseEscalationReturn {
  const [alerts, setAlerts] = useState<EscalatedAlert[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [escalationConfig, setEscalationConfig] = useState<EscalationLevel[]>(ESCALATION_CONFIG)
  const previousAlerts = useRef<Map<string, number>>(new Map())
  const audioRef = useRef<HTMLAudioElement | null>(null)
  const registeredEscalations = useRef<Set<string>>(new Set()) // Track registered escalations

  // Initialiser l'audio pour les notifications d'escalade
  useEffect(() => {
    if (typeof window !== 'undefined') {
      audioRef.current = new Audio('/escalation-alert.mp3')
      audioRef.current.volume = 0.7
    }
  }, [])

  const fetchEscalationConfig = useCallback(async () => {
    try {
      const res = await fetchWithRefresh('/api/escalades/settings')
      if (!res.ok) return

      const data = await res.json()
      if (!Array.isArray(data)) return

      setEscalationConfig(buildConfigFromSettings(data))
    } catch (err) {
      console.warn('[Escalation] Config fetch failed:', err)
    }
  }, [])

  // Fonction pour enregistrer une escalade dans la BDD
  const registerEscalation = useCallback(async (alertId: string, level: number, machineName: string) => {
    const escalationKey = `${alertId}-${level}`
    
    // Ne pas ré-enregistrer si déjà fait
    if (registeredEscalations.current.has(escalationKey)) {
      return
    }
    
    try {
      const niveau = mapLevelToBackendNiveau(level)
      const levelConfig = escalationConfig.find(l => l.level === level) ?? ESCALATION_CONFIG.find(l => l.level === level)
      const message = `Escalade automatique vers ${levelConfig?.name || niveau} pour ${machineName}`
      
      // Utiliser POST sur /api/alerts/:id pour créer une escalade
      const res = await fetchWithRefresh(`/api/alerts/${alertId}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ niveau, message }),
      })
      
      if (res.ok) {
        registeredEscalations.current.add(escalationKey)
        console.log(`[Escalation] Enregistrée: ${niveau} pour alerte ${alertId}`)
      }
    } catch (err) {
      console.error('[Escalation] Erreur enregistrement:', err)
    }
  }, [escalationConfig])

  const fetchAlerts = useCallback(async () => {
    try {
      setLoading(true)
      setError(null)
      const res = await fetchWithRefresh('/api/alerts')

      if (!res.ok) {
        throw new Error(`Erreur ${res.status}`)
      }

      const data = await res.json()
      let rawAlerts: any[] = []

      if (Array.isArray(data)) {
        rawAlerts = data
      } else if (data.data && Array.isArray(data.data)) {
        rawAlerts = data.data
      }

      // Filtrer les alertes actives (CRITIQUE et ASSISTANCE uniquement)
      rawAlerts = rawAlerts.filter(a =>
        (a.priority === 'CRITIQUE' || a.priority === 'ASSISTANCE') &&
        (a.statut === 'ACTIVE' || a.statut === 'ACQUITTEE' || a.statut === 'INTERVENTION' || a.statut === 'DECLENCHEE')
      )

      // Enrichir avec les informations d'escalade
      const enrichedAlerts: EscalatedAlert[] = rawAlerts.map(alert => {
        const escalationLevel = getEscalationLevelFromConfig(alert.createdAt, escalationConfig)
        const { minutes, nextLevel } = getTimeToNextEscalationFromConfig(alert.createdAt, escalationConfig)
        const created = new Date(alert.createdAt)
        const elapsedMinutes = Math.floor((Date.now() - created.getTime()) / 60000)

        // Vérifier si c'est une nouvelle escalade
        const previousLevel = previousAlerts.current.get(alert.id)
        const isNew = previousLevel !== undefined && previousLevel < escalationLevel.level

        return {
          id: alert.id,
          machineName: alert.machineName,
          ligneProduction: alert.ligneProduction,
          priority: alert.priority,
          statut: alert.statut,
          description: alert.description,
          createdAt: alert.createdAt,
          escalationLevel,
          timeToNextEscalation: minutes,
          nextEscalationLevel: nextLevel,
          elapsedMinutes,
          isNew,
        }
      })

      // Enregistrer les escalades dans la BDD pour les nouvelles escalades
      for (const alert of enrichedAlerts) {
        if (alert.isNew || !previousAlerts.current.has(alert.id)) {
          // Enregistrer l'escalade actuelle
          if (alert.escalationLevel.level > 0) {
            registerEscalation(alert.id, alert.escalationLevel.level, alert.machineName)
          }
        }
      }

      // Jouer un son si une alerte a escaladé vers un niveau qui concerne l'utilisateur
      const hasNewEscalation = enrichedAlerts.some(alert => {
        if (!alert.isNew) return false
        return alert.escalationLevel.notifyRoles.includes(userRole)
      })

      if (hasNewEscalation && audioRef.current) {
        audioRef.current.play().catch(() => {})
      }

      // Mettre à jour le cache des niveaux précédents
      enrichedAlerts.forEach(alert => {
        previousAlerts.current.set(alert.id, alert.escalationLevel.level)
      })

      // Trier par niveau d'escalade (plus critique en premier) puis par temps
      enrichedAlerts.sort((a, b) => {
        if (b.escalationLevel.level !== a.escalationLevel.level) {
          return b.escalationLevel.level - a.escalationLevel.level
        }
        return b.elapsedMinutes - a.elapsedMinutes
      })

      setAlerts(enrichedAlerts)
    } catch (err) {
      console.error('Erreur lors du chargement des alertes:', err)
      setError(err instanceof Error ? err.message : 'Erreur inconnue')
    } finally {
      setLoading(false)
    }
  }, [userRole, registerEscalation, escalationConfig])

  useEffect(() => {
    fetchEscalationConfig()
  }, [fetchEscalationConfig])

  useEffect(() => {
    fetchAlerts()
    const interval = setInterval(fetchAlerts, pollInterval)
    return () => clearInterval(interval)
  }, [fetchAlerts, pollInterval])

  // Grouper les alertes par niveau d'escalade
  const alertsByLevel = alerts.reduce((acc, alert) => {
    const level = alert.escalationLevel.level
    if (!acc[level]) acc[level] = []
    acc[level].push(alert)
    return acc
  }, {} as Record<number, EscalatedAlert[]>)

  // Alertes critiques (niveau admin - 15+ min)
  const criticalEscalations = alerts.filter(a => a.escalationLevel.level >= 2)
  
  // Alertes warning (niveau superviseur - 5-15 min)
  const warningEscalations = alerts.filter(a => a.escalationLevel.level === 1)

  return {
    alerts,
    alertsByLevel,
    loading,
    error,
    refresh: fetchAlerts,
    criticalEscalations,
    warningEscalations,
  }
}
