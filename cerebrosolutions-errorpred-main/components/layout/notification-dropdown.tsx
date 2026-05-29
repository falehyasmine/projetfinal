'use client'

import { useState, useEffect, useRef } from 'react'
import { Bell, AlertCircle, AlertTriangle, CheckCircle, X, RefreshCw, Volume2, VolumeX } from 'lucide-react'
import { useAlertNotifications, AlertNotification } from '@/hooks/useAlertNotifications'
import Link from 'next/link'

export function NotificationDropdown() {
  const { notifications, unreadCount, loading, markAsRead, markAllAsRead, refresh } = useAlertNotifications()
  const [isOpen, setIsOpen] = useState(false)
  const [soundEnabled, setSoundEnabled] = useState(true)
  const dropdownRef = useRef<HTMLDivElement>(null)
  const prevCountRef = useRef(0)
  const audioRef = useRef<HTMLAudioElement | null>(null)

  // Jouer un son pour les nouvelles notifications critiques
  useEffect(() => {
    if (typeof window !== 'undefined' && !audioRef.current) {
      audioRef.current = new Audio('/notification.mp3')
      audioRef.current.volume = 0.5
    }
  }, [])

  useEffect(() => {
    const criticalCount = notifications.filter(n => n.priority === 'CRITIQUE' && n.isNew).length
    if (criticalCount > 0 && soundEnabled && audioRef.current) {
      audioRef.current.play().catch(() => {})
    }
    prevCountRef.current = notifications.length
  }, [notifications, soundEnabled])

  // Fermer le dropdown quand on clique à l'extérieur
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const getPriorityIcon = (priority: string) => {
    switch (priority) {
      case 'CRITIQUE':
        return <AlertCircle className="w-4 h-4 text-status-critical" />
      case 'MAJEURE':
      case 'ASSISTANCE':
        return <AlertTriangle className="w-4 h-4 text-status-warning" />
      default:
        return <CheckCircle className="w-4 h-4 text-status-ok" />
    }
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'CRITIQUE':
        return 'border-l-status-critical bg-status-critical/5'
      case 'MAJEURE':
      case 'ASSISTANCE':
        return 'border-l-status-warning bg-status-warning/5'
      default:
        return 'border-l-status-ok bg-status-ok/5'
    }
  }

  const getPriorityLabel = (priority: string) => {
    switch (priority) {
      case 'CRITIQUE': return 'Critique'
      case 'MAJEURE': return 'Majeure'
      case 'MINEURE': return 'Mineure'
      case 'ASSISTANCE': return 'Assistance'
      case 'INFO': return 'Info'
      default: return priority
    }
  }

  const formatTimeAgo = (dateStr: string) => {
    const date = new Date(dateStr)
    const now = new Date()
    const diffMs = now.getTime() - date.getTime()
    const diffMins = Math.floor(diffMs / 60000)
    const diffHours = Math.floor(diffMins / 60)

    if (diffMins < 1) return 'À l\'instant'
    if (diffMins < 60) return `Il y a ${diffMins} min`
    if (diffHours < 24) return `Il y a ${diffHours}h`
    return date.toLocaleDateString('fr-FR')
  }

  return (
    <div className="relative" ref={dropdownRef}>
      {/* Bouton de notification */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="relative p-2 hover:bg-muted rounded-lg transition-colors group"
      >
        <Bell size={20} className={`text-foreground ${unreadCount > 0 ? 'animate-bounce' : ''}`} />
        {unreadCount > 0 && (
          <span className="absolute -top-1 -right-1 min-w-[20px] h-5 flex items-center justify-center bg-status-critical text-white text-xs font-bold rounded-full px-1">
            {unreadCount > 99 ? '99+' : unreadCount}
          </span>
        )}
      </button>

      {/* Dropdown */}
      {isOpen && (
        <div
          className="absolute right-2 mt-2 max-h-[60vh] sm:max-h-[500px] bg-card border border-border rounded-lg shadow-xl z-50 overflow-hidden sm:w-96"
          style={{ width: 'clamp(320px, 90vw, 360px)' }}
        >
          {/* En-tête */}
          <div className="px-2 py-2 sm:px-4 sm:py-3 border-b border-border bg-muted/50">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Bell size={18} className="text-primary" />
                <h3 className="font-semibold text-foreground text-sm sm:text-base">Notifications</h3>
                {unreadCount > 0 && (
                  <span className="bg-status-critical text-white text-[10px] px-1.5 py-0.5 rounded-full">
                    {unreadCount} nouvelles
                  </span>
                )}
              </div>
              <div className="flex items-center gap-1">
                <button
                  onClick={() => setSoundEnabled(!soundEnabled)}
                  className="p-1.5 hover:bg-muted rounded transition-colors"
                  title={soundEnabled ? 'Désactiver le son' : 'Activer le son'}
                >
                  {soundEnabled ? <Volume2 size={16} /> : <VolumeX size={16} />}
                </button>
                <button
                  onClick={refresh}
                  className="p-1.5 hover:bg-muted rounded transition-colors"
                  title="Actualiser"
                >
                  <RefreshCw size={16} className={loading ? 'animate-spin' : ''} />
                </button>
                <button
                  onClick={() => setIsOpen(false)}
                  className="p-1.5 hover:bg-muted rounded transition-colors"
                >
                  <X size={16} />
                </button>
              </div>
            </div>
          </div>

          {/* Liste des notifications */}
          <div className="max-h-[calc(60vh-96px)] sm:max-h-[380px] overflow-y-auto">
            {loading && notifications.length === 0 ? (
              <div className="flex items-center justify-center py-8">
                <RefreshCw className="w-6 h-6 animate-spin text-muted-foreground" />
              </div>
            ) : notifications.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-8 text-muted-foreground">
                <Bell size={32} className="mb-2 opacity-50" />
                <p>Aucune alerte active</p>
              </div>
            ) : (
              notifications.slice(0, 10).map((notification) => (
                <NotificationItem
                  key={notification.id}
                  notification={notification}
                  onRead={() => markAsRead(notification.id)}
                  getPriorityIcon={getPriorityIcon}
                  getPriorityColor={getPriorityColor}
                  getPriorityLabel={getPriorityLabel}
                  formatTimeAgo={formatTimeAgo}
                />
              ))
            )}
          </div>

          {/* Pied de page */}
          {notifications.length > 0 && (
            <div className="px-2 py-2 sm:px-4 sm:py-3 border-t border-border bg-muted/50 flex items-center justify-between">
              <button
                onClick={markAllAsRead}
                className="text-xs sm:text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                Tout marquer comme lu
              </button>
              <Link
                href="/dashboard/technician"
                onClick={() => setIsOpen(false)}
                className="text-xs sm:text-sm font-medium text-primary hover:text-primary/80 transition-colors"
              >
                Voir tout →
              </Link>
            </div>
          )}
        </div>
      )}
    </div>
  )
}

interface NotificationItemProps {
  notification: AlertNotification
  onRead: () => void
  getPriorityIcon: (priority: string) => React.ReactNode
  getPriorityColor: (priority: string) => string
  getPriorityLabel: (priority: string) => string
  formatTimeAgo: (dateStr: string) => string
}

function NotificationItem({
  notification,
  onRead,
  getPriorityIcon,
  getPriorityColor,
  getPriorityLabel,
  formatTimeAgo
}: NotificationItemProps) {
  return (
    <div
      onClick={onRead}
      className={`px-2 py-2 sm:px-4 sm:py-3 border-l-4 cursor-pointer hover:bg-muted/50 transition-colors ${getPriorityColor(notification.priority)} ${notification.isNew ? 'bg-primary/5' : ''}`}
    >
      <div className="flex items-start gap-3">
        <div className="flex-shrink-0 mt-0.5">
          {getPriorityIcon(notification.priority)}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <span className="font-semibold text-xs sm:text-sm text-foreground truncate">
              {notification.machineName}
            </span>
            {notification.isNew && (
              <span className="bg-primary text-primary-foreground text-[9px] px-1.5 py-0.5 rounded font-medium">
                NOUVEAU
              </span>
            )}
          </div>
          <p className="text-[11px] sm:text-xs text-muted-foreground mb-1 truncate">
            {notification.ligneProduction}
          </p>
          <p className="text-xs sm:text-sm text-foreground line-clamp-2">
            {notification.description || `Alerte ${getPriorityLabel(notification.priority)} détectée`}
          </p>
          <div className="flex items-center justify-between mt-2">
            <span className={`text-[11px] sm:text-xs font-medium px-2 py-0.5 rounded ${
              notification.priority === 'CRITIQUE'
                ? 'bg-status-critical/20 text-status-critical'
                : notification.priority === 'MAJEURE' || notification.priority === 'ASSISTANCE'
                ? 'bg-status-warning/20 text-status-warning'
                : 'bg-status-ok/20 text-status-ok'
            }`}>
              {getPriorityLabel(notification.priority)}
            </span>
            <span className="text-[11px] sm:text-xs text-muted-foreground">
              {formatTimeAgo(notification.createdAt)}
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}
