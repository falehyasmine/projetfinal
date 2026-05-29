'use client'

import { useEffect, useState, useCallback, useRef } from 'react'
import { fetchWithRefresh } from '@/app/lib/fetchWithRefresh'

export interface AlertNotification {
  id: string
  machineName: string
  ligneProduction: string
  priority: 'CRITIQUE' | 'MAJEURE' | 'MINEURE' | 'INFO' | 'ASSISTANCE'
  statut: 'ACTIVE' | 'ACQUITTEE' | 'INTERVENTION' | 'RESOLUE' | 'ANNULEE' | 'DECLENCHEE'
  description: string | null
  createdAt: string
  isNew?: boolean
}

interface UseAlertNotificationsReturn {
  notifications: AlertNotification[]
  unreadCount: number
  loading: boolean
  error: string | null
  markAsRead: (id: string) => void
  markAllAsRead: () => void
  refresh: () => void
}

export function useAlertNotifications(pollInterval = 15000): UseAlertNotificationsReturn {
  const [notifications, setNotifications] = useState<AlertNotification[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const previousIds = useRef<Set<string>>(new Set())
  const isFirstLoad = useRef(true)
  const readIdsRef = useRef<Set<string>>(new Set())
  const READ_IDS_KEY = 'sf_read_alert_ids'

  const [readIds, setReadIds] = useState<Set<string>>(() => {
    if (typeof window === 'undefined') return new Set()
    const raw = localStorage.getItem(READ_IDS_KEY)
    if (!raw) return new Set()
    try {
      const parsed = JSON.parse(raw)
      if (Array.isArray(parsed)) {
        const restored = new Set(parsed)
        readIdsRef.current = restored
        return restored
      }
    } catch {
      localStorage.removeItem(READ_IDS_KEY)
    }
    return new Set()
  })

  useEffect(() => {
    readIdsRef.current = readIds
    if (typeof window === 'undefined') return
    localStorage.setItem(READ_IDS_KEY, JSON.stringify([...readIds]))
    setNotifications(prev => prev.map((n) =>
      readIds.has(n.id) ? { ...n, isNew: false } : n
    ))
  }, [readIds])

  const fetchNotifications = useCallback(async () => {
    try {
      setError(null)
      const res = await fetchWithRefresh('/api/alerts')
      
      if (!res.ok) {
        throw new Error(`Erreur ${res.status}`)
      }

      const data = await res.json()
      let alerts: AlertNotification[] = []

      if (Array.isArray(data)) {
        alerts = data
      } else if (data.data && Array.isArray(data.data)) {
        alerts = data.data
      } else if (data.ok && data.data) {
        alerts = data.data
      }

      // Filtrer uniquement les alertes CRITIQUE et ASSISTANCE actives
      alerts = alerts.filter(a => 
        (a.priority === 'CRITIQUE' || a.priority === 'ASSISTANCE') &&
        (a.statut === 'ACTIVE' || a.statut === 'ACQUITTEE' || a.statut === 'INTERVENTION' || a.statut === 'DECLENCHEE')
      )

      // Trier par date (plus récent en premier)
      alerts.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())

      // Marquer les nouvelles alertes
      const currentIds = new Set(alerts.map(a => a.id))
      
      if (!isFirstLoad.current) {
        alerts = alerts.map(alert => ({
          ...alert,
          isNew: !previousIds.current.has(alert.id) && !readIdsRef.current.has(alert.id)
        }))
      } else {
        isFirstLoad.current = false
      }

      previousIds.current = currentIds
      setNotifications(alerts)
    } catch (err) {
      console.error('Erreur lors du chargement des notifications:', err)
      setError(err instanceof Error ? err.message : 'Erreur inconnue')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    fetchNotifications()
    const interval = setInterval(fetchNotifications, pollInterval)
    return () => clearInterval(interval)
  }, [fetchNotifications, pollInterval])

  const markAsRead = useCallback((id: string) => {
    setReadIds(prev => new Set([...prev, id]))
    setNotifications(prev => prev.map((n) =>
      n.id === id ? { ...n, isNew: false } : n
    ))
  }, [])

  const markAllAsRead = useCallback(() => {
    setReadIds(new Set(notifications.map(n => n.id)))
    setNotifications(prev => prev.map((n) => ({ ...n, isNew: false })))
  }, [notifications])

  return {
    notifications,
    unreadCount: notifications.filter(n => !readIds.has(n.id)).length,
    loading,
    error,
    markAsRead,
    markAllAsRead,
    refresh: fetchNotifications
  }
}
