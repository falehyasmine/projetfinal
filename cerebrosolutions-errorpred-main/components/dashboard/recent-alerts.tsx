'use client'

import { useEffect, useState } from 'react'
import { fetchWithRefresh } from '@/app/lib/fetchWithRefresh'
import { AlertCircle, AlertTriangle, CheckCircle } from 'lucide-react'

interface ApiAlert {
  id: string
  machineName: string
  ligneProduction: string
  priority: string
  statut: string
  description: string | null
  createdAt: string
}

interface Alert {
  id: string
  machine: string
  message: string
  severity: 'critical' | 'warning' | 'info'
  timestamp: string
  resolved: boolean
  priority: string
}

export function RecentAlerts() {
  const [alerts, setAlerts] = useState<Alert[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchAlerts()
    const interval = setInterval(fetchAlerts, 30000)
    return () => clearInterval(interval)
  }, [])

  async function fetchAlerts() {
    try {
      const res = await fetchWithRefresh('/api/alerts')
      if (res.ok) {
        const data: ApiAlert[] = await res.json()
        
        // Trier par date décroissante et prendre les 5 premières
        data.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
        
        const mappedAlerts: Alert[] = data.slice(0, 5).map(alert => ({
          id: alert.id,
          machine: alert.machineName,
          message: alert.description || `Alerte ${alert.priority} sur ${alert.machineName}`,
          severity: mapSeverity(alert.priority),
          timestamp: formatTimestamp(alert.createdAt),
          resolved: alert.statut === 'RESOLUE',
          priority: alert.priority,
        }))
        
        setAlerts(mappedAlerts)
      }
    } catch (err) {
      console.error('Error fetching alerts:', err)
    } finally {
      setLoading(false)
    }
  }

  function mapSeverity(priority: string): 'critical' | 'warning' | 'info' {
    switch (priority?.toUpperCase()) {
      case 'CRITIQUE':
        return 'critical'
      case 'ASSISTANCE':
      case 'MAJEURE':
        return 'warning'
      default:
        return 'info'
    }
  }

  function formatTimestamp(dateStr: string): string {
    const date = new Date(dateStr)
    const now = new Date()
    const diffMs = now.getTime() - date.getTime()
    const diffMins = Math.floor(diffMs / 60000)
    const diffHours = Math.floor(diffMins / 60)
    const diffDays = Math.floor(diffHours / 24)

    if (diffMins < 1) return 'Just now'
    if (diffMins < 60) return `${diffMins} minute${diffMins > 1 ? 's' : ''} ago`
    if (diffHours < 24) return `${diffHours} hour${diffHours > 1 ? 's' : ''} ago`
    return `${diffDays} day${diffDays > 1 ? 's' : ''} ago`
  }

  const getSeverityIcon = (severity: string) => {
    switch (severity) {
      case 'critical':
        return <AlertCircle className="w-5 h-5 text-status-critical" />
      case 'warning':
        return <AlertTriangle className="w-5 h-5 text-status-warning" />
      case 'info':
        return <CheckCircle className="w-5 h-5 text-status-ok" />
    }
  }

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'critical':
        return 'bg-status-critical/10 border-status-critical/20'
      case 'warning':
        return 'bg-status-warning/10 border-status-warning/20'
      case 'info':
        return 'bg-status-ok/10 border-status-ok/20'
    }
  }

  const getPriorityLabel = (priority: string) => {
    switch (priority?.toUpperCase()) {
      case 'CRITIQUE':
        return 'Critical'
      case 'ASSISTANCE':
        return 'Assistance'
      case 'MAJEURE':
        return 'Major'
      case 'MINEURE':
        return 'Minor'
      default:
        return priority
    }
  }

  if (loading) {
    return (
      <div className="bg-card border border-border rounded-lg p-6">
        <div className="animate-pulse space-y-4">
          <div className="h-4 bg-muted rounded w-1/4"></div>
          <div className="h-16 bg-muted rounded"></div>
          <div className="h-16 bg-muted rounded"></div>
        </div>
      </div>
    )
  }

  return (
    <div className="bg-card border border-border rounded-lg overflow-hidden">
      <div className="px-6 py-4 border-b border-border">
        <h2 className="text-lg font-bold text-foreground">Recent Alerts</h2>
      </div>

      <div className="divide-y divide-border">
        {alerts.length === 0 ? (
          <div className="px-6 py-8 text-center text-muted-foreground">
            No alerts found
          </div>
        ) : (
          alerts.map((alert) => (
            <div
              key={alert.id}
              className={`px-6 py-4 flex items-start gap-4 border-l-4 ${getSeverityColor(alert.severity)} ${
                alert.resolved ? 'opacity-60' : ''
              }`}
            >
              <div className="flex-shrink-0 mt-0.5">{getSeverityIcon(alert.severity)}</div>

              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-2 mb-1">
                  <p className="text-sm font-semibold text-foreground">{alert.machine}</p>
                  <div className="flex gap-2">
                    <span className={`text-xs font-medium px-2 py-1 rounded ${
                      alert.severity === 'critical' 
                        ? 'bg-status-critical/20 text-status-critical' 
                        : alert.severity === 'warning'
                        ? 'bg-status-warning/20 text-status-warning'
                        : 'bg-status-ok/20 text-status-ok'
                    }`}>
                      {getPriorityLabel(alert.priority)}
                    </span>
                    {alert.resolved && (
                      <span className="text-xs font-medium text-muted-foreground bg-muted px-2 py-1 rounded">
                        Resolved
                      </span>
                    )}
                  </div>
                </div>
                <p className="text-sm text-muted-foreground mb-2">{alert.message}</p>
                <p className="text-xs text-muted-foreground">{alert.timestamp}</p>
              </div>

              <a 
                href={`/dashboard/alerts`}
                className="flex-shrink-0 px-3 py-2 text-xs font-medium bg-primary text-primary-foreground rounded hover:bg-primary/90 transition-colors"
              >
                View
              </a>
            </div>
          ))
        )}
      </div>

      <div className="px-6 py-3 bg-muted text-center">
        <a href="/dashboard/alerts" className="text-sm font-medium text-primary hover:text-primary/90">
          View all alerts →
        </a>
      </div>
    </div>
  )
}
