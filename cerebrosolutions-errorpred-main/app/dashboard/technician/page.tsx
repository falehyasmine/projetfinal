'use client'

import { useState, useEffect, useRef } from 'react'
import { useRouter } from 'next/navigation'
import { 
  Bell, 
  AlertCircle, 
  AlertTriangle, 
  CheckCircle, 
  RefreshCw, 
  Filter,
  Clock,
  MapPin,
  Volume2,
  VolumeX,
} from 'lucide-react'
import { useEscalation } from '@/hooks/useEscalation'

// ─── Escalation config (not displayed) ───────────────────────────────────────
const ESCALATION_DELAYS = {
  technician: 0,   // minutes — immediate
  supervisor: 5,   // minutes — after 5 min
  admin:      15,  // minutes — after 15 min
} as const
// ─────────────────────────────────────────────────────────────────────────────

function useAlertSound() {
  const playSound = () => {
    const ctx = new (window.AudioContext || (window as any).webkitAudioContext)()

    // Bip 1
    const osc1 = ctx.createOscillator()
    const gain1 = ctx.createGain()
    osc1.connect(gain1)
    gain1.connect(ctx.destination)
    osc1.frequency.setValueAtTime(880, ctx.currentTime)
    gain1.gain.setValueAtTime(0.3, ctx.currentTime)
    gain1.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.2)
    osc1.start(ctx.currentTime)
    osc1.stop(ctx.currentTime + 0.2)

    // Bip 2
    const osc2 = ctx.createOscillator()
    const gain2 = ctx.createGain()
    osc2.connect(gain2)
    gain2.connect(ctx.destination)
    osc2.frequency.setValueAtTime(1100, ctx.currentTime + 0.25)
    gain2.gain.setValueAtTime(0.3, ctx.currentTime + 0.25)
    gain2.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.45)
    osc2.start(ctx.currentTime + 0.25)
    osc2.stop(ctx.currentTime + 0.45)
  }

  return { playSound }
}

export default function TechnicianPage() {
  const router = useRouter()
  const [filter, setFilter] = useState<'all' | 'CRITIQUE' | 'ASSISTANCE'>('all')
  const [userRole, setUserRole] = useState<string>('TECHNICIEN')
  const [muted, setMuted] = useState(false)
  const prevAlertIds = useRef<Set<string>>(new Set())
  const { playSound } = useAlertSound()

  useEffect(() => {
    const cookieUser = document.cookie
      .split('; ')
      .find(c => c.startsWith('sf_user='))
      ?.split('=')[1]
    const stored = cookieUser ?? localStorage.getItem('sf_user')
    if (stored) {
      try {
        const parsed = JSON.parse(decodeURIComponent(stored))
        setUserRole(parsed.role)
      } catch {}
    }
  }, [])

  const { alerts, loading, refresh } = useEscalation(userRole, 10000)

  // Détecte les nouvelles alertes et joue le son
  useEffect(() => {
    if (loading || muted) return
    const newAlerts = alerts.filter(a => !prevAlertIds.current.has(a.id))
    if (newAlerts.length > 0 && prevAlertIds.current.size > 0) {
      playSound()
    }
    prevAlertIds.current = new Set(alerts.map(a => a.id))
  }, [alerts])

  const filteredAlerts = alerts.filter(a => {
    if (filter !== 'all' && a.priority !== filter) return false
    return true
  })

  const handleResolve = (alertId: string, machineName: string, ligneProduction: string) => {
    const params = new URLSearchParams({ alertId, machineName, ligneProduction })
    router.push(`/dashboard/failure-codes?${params.toString()}`)
  }


  const getPriorityIcon = (priority: string) => {
    switch (priority) {
      case 'CRITIQUE':   return <AlertCircle  className="w-5 h-5 text-red-500" />
      case 'ASSISTANCE': return <AlertTriangle className="w-5 h-5 text-yellow-400" />
      default:           return <CheckCircle  className="w-5 h-5 text-status-ok" />
    }
  }

  const formatTimestamp = (dateStr: string) =>
    new Date(dateStr).toLocaleString('en-GB', {
      day: '2-digit', month: '2-digit', year: 'numeric',
      hour: '2-digit', minute: '2-digit',
    })

  return (
    <div className="space-y-6">

      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground flex items-center gap-3">
            <Bell className="w-8 h-8 text-primary" />
            Technician Interface
          </h1>
          <p className="text-muted-foreground mt-1">Real-time alert notifications</p>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setMuted(m => !m)}
            className="flex items-center gap-2 px-3 py-2 bg-card border border-border rounded-lg hover:bg-muted transition-colors"
            title={muted ? 'Unmute' : 'Mute'}
          >
            {muted
              ? <VolumeX size={18} className="text-muted-foreground" />
              : <Volume2  size={18} className="text-status-ok" />
            }
          </button>
          <button
            onClick={refresh}
            className="flex items-center gap-2 px-4 py-2 bg-card border border-border rounded-lg hover:bg-muted transition-colors"
          >
            <RefreshCw size={18} className={loading ? 'animate-spin' : ''} />
            <span className="hidden sm:inline">Refresh</span>
          </button>
        </div>
      </div>

      {/* Filters */}
      <div className="flex items-center gap-3">
        <Filter size={16} className="text-muted-foreground" />
        <span className="text-sm text-muted-foreground">Priority:</span>
        {(['all', 'CRITIQUE', 'ASSISTANCE'] as const).map((key) => (
          <button
            key={key}
            onClick={() => setFilter(key)}
            className={`px-3 py-1.5 rounded-full text-sm font-medium transition-colors ${
              filter === key
                ? 'bg-primary text-primary-foreground'
                : 'bg-muted text-muted-foreground hover:bg-muted/80'
            }`}
          >
            {key === 'all' ? 'All' : key.charAt(0) + key.slice(1).toLowerCase()}
          </button>
        ))}
      </div>

      {/* Alert list */}
      <div className="bg-card border border-border rounded-lg overflow-hidden">
        <div className="px-6 py-4 border-b border-border bg-muted/30">
          <h2 className="text-lg font-semibold text-foreground flex items-center gap-2">
            <Bell size={20} />
            {filteredAlerts.length} Active Alert{filteredAlerts.length !== 1 ? 's' : ''}
          </h2>
        </div>

        {loading && alerts.length === 0 ? (
          <div className="flex items-center justify-center py-16">
            <RefreshCw className="w-8 h-8 animate-spin text-muted-foreground" />
            <span className="ml-3 text-muted-foreground">Loading alerts…</span>
          </div>
        ) : filteredAlerts.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16 text-muted-foreground">
            <CheckCircle size={48} className="mb-4 opacity-50" />
            <p className="text-lg font-medium">No active alerts</p>
            <p className="text-sm">All systems are operating normally</p>
          </div>
        ) : (
          <div className="divide-y divide-border">
            {filteredAlerts.map((alert) => (
              <div
                key={alert.id}
                className={`p-6 border-l-4 transition-colors ${
                  alert.priority === 'CRITIQUE'
                    ? 'border-red-500 bg-red-500/10 hover:bg-red-500/15'
                    : 'border-yellow-400 bg-yellow-400/10 hover:bg-yellow-400/15'
                }`}
              >
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 mt-1">
                    {getPriorityIcon(alert.priority)}
                  </div>

                  <div className="flex-1 min-w-0">
                    {/* Title + badges */}
                    <div className="flex flex-wrap items-center gap-2 mb-1">
                      <h3 className="text-base font-semibold text-foreground">
                        {alert.machineName}
                      </h3>
                      <span className={`text-xs font-medium px-2 py-0.5 rounded ${
                        alert.priority === 'CRITIQUE'
                          ? 'bg-red-500/20 text-red-500'
                          : 'bg-yellow-400/20 text-yellow-500'
                      }`}>
                        {alert.priority}
                      </span>
                      <span className="text-xs px-2 py-0.5 rounded bg-muted text-muted-foreground">
                        {alert.statut}
                      </span>
                    </div>

                    {/* Location */}
                    <div className="flex items-center gap-1 text-sm text-muted-foreground mb-2">
                      <MapPin size={13} />
                      <span>{alert.ligneProduction}</span>
                    </div>

                    {/* Description */}
                    <p className="text-sm text-foreground mb-4">
                      {alert.description ?? `${alert.priority} alert detected on ${alert.machineName}`}
                    </p>

                    {/* Footer */}
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-1 text-xs text-muted-foreground">
                        <Clock size={12} />
                        <span>{formatTimestamp(alert.createdAt)}</span>
                      </div>
                      <button
                        onClick={() => handleResolve(alert.id, alert.machineName, alert.ligneProduction)}
                        className="flex items-center gap-2 px-4 py-2 bg-status-ok text-white rounded-lg hover:bg-status-ok/90 transition-colors text-sm font-medium"
                      >
                        <CheckCircle size={15} />
                        Issue Description
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Auto-refresh indicator */}
      <div className="text-center text-xs text-muted-foreground">
        <span className="inline-flex items-center gap-2">
          <span className="w-2 h-2 bg-status-ok rounded-full animate-pulse" />
          Auto-refreshing every 10 seconds
        </span>
      </div>
    </div>
  )
}