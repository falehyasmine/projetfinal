"use client"
import { useEffect, useState } from 'react'
import { fetchWithRefresh } from '@/app/lib/fetchWithRefresh'

interface EscaladeSetting {
  id: string
  niveau: string
  delaiMinutes: number
}

interface Escalade {
  id: string
  machine: string
  niveau: string
  statut: string
  createdAt: string
  updatedAt: string
}

const PRISMA_TO_REACT_NIVEAU: Record<string, string> = {
  TECHNICIEN: 'Technician',
  SUPERVISEUR: 'Supervisor',
  ADMIN: 'Administrator',
}

const REACT_TO_PRISMA_NIVEAU: Record<string, string> = {
  Technician: 'TECHNICIEN',
  Supervisor: 'SUPERVISEUR',
  Administrator: 'ADMIN',
}

const PRISMA_TO_REACT_STATUT: Record<string, string> = {
  DECLENCHEE: 'Open',
  EN_COURS: 'In progress',
  RESOLUE: 'Resolved',
}

const NIVEAU_CONFIG: Record<string, { badge: string; dot: string; next: string; notif: string }> = {
  'Technician':    { badge: 'bg-green-500/10 text-green-400 border border-green-900',  dot: 'bg-green-500',  next: '→ Supervisor',    notif: 'Technicians' },
  'Supervisor':    { badge: 'bg-amber-500/10 text-amber-400 border border-amber-900',  dot: 'bg-amber-500',  next: '→ Administrator', notif: 'Supervisor (SMS)' },
  'Administrator': { badge: 'bg-red-500/10 text-red-400 border border-red-900',        dot: 'bg-red-500',    next: '— Max Level',     notif: 'Admin (Call)' },
}

const STATUT_CONFIG: Record<string, string> = {
  'Open':        'bg-red-500/10 text-red-400 border border-red-900/50',
  'In progress': 'bg-amber-500/10 text-amber-400 border border-amber-900/50',
  'Resolved':    'bg-green-500/10 text-green-400 border border-green-900/50',
}



function NiveauBadge({ niveau }: { niveau: string }) {
  const cfg = NIVEAU_CONFIG[niveau] ?? { badge: 'bg-slate-500/10 text-slate-400', dot: 'bg-slate-500' }
  return (
    <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold ${cfg.badge}`}>
      <span className={`w-1.5 h-1.5 rounded-full ${cfg.dot}`} />
      {niveau}
    </span>
  )
}

function StatutBadge({ statut }: { statut: string }) {
  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold ${STATUT_CONFIG[statut] ?? 'bg-slate-500/10 text-slate-400'}`}>
      {statut}
    </span>
  )
}

export default function EscalationSettingsPage() {
  const [settings, setSettings]         = useState<EscaladeSetting[]>([])
  const [escalades, setEscalades]       = useState<Escalade[]>([])
  const [loading, setLoading]           = useState(true)
  const [saving, setSaving]             = useState(false)
  const [error, setError]               = useState<string | null>(null)
  const [success, setSuccess]           = useState<string | null>(null)
  const [filterNiveau, setFilterNiveau] = useState('')
  const [filterStatut, setFilterStatut] = useState('')
  const [search, setSearch]             = useState('')

  useEffect(() => { fetchSettings(); fetchEscalades() }, [])

  useEffect(() => {
    if (!success) return
    const timeout = setTimeout(() => setSuccess(null), 2500)
    return () => clearTimeout(timeout)
  }, [success])

  async function fetchSettings() {
    setLoading(true)
    setError(null)
    try {
      const res = await fetchWithRefresh('/api/escalades/settings', { credentials: 'include' })
      if (res.ok) {
        const data = await res.json()
        setSettings(data.map((s: any) => ({
          ...s,
          niveau: PRISMA_TO_REACT_NIVEAU[s.niveau] || s.niveau,
        })))
      } else {
        setError('Error loading settings')
      }
    } catch {
      setError('Error loading settings')
    } finally {
      setLoading(false)
    }
  }

  async function fetchEscalades() {
    try {
      const res = await fetchWithRefresh('/api/escalades', { credentials: 'include' })
      if (res.ok) {
        const data = await res.json()
        setEscalades(data.map((e: any) => ({
          ...e,
          niveau:  PRISMA_TO_REACT_NIVEAU[e.niveau]  || e.niveau,
          statut:  PRISMA_TO_REACT_STATUT[e.statut]  || e.statut,
          machine: e.machine || 'Unknown Machine',
        })))
      } else {
        const errorText = await res.text()
        console.error('API Error:', res.status, errorText)
        setError('Failed to fetch escalades')
      }
    } catch (err) {
      console.error('Fetch Error:', err)
      setError('Error loading escalations')
    }
  }

  async function saveSettings() {
    console.log('saveSettings called!')
    console.log('settings:', settings)
    setSaving(true); setError(null); setSuccess(null)

    const payload = settings.map(s => ({
      ...s,
      niveau: REACT_TO_PRISMA_NIVEAU[s.niveau] || s.niveau,
    }))
    console.log('Payload:', payload)

    try {
      const res = await fetchWithRefresh('/api/escalades/settings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify(payload),
      })

      console.log('Save response status:', res.status)

      if (!res.ok) {
        const errorText = await res.text()
        console.error('Save error:', errorText)
        throw new Error(errorText || `HTTP ${res.status}`)
      }

      setSuccess('Configuration saved.')
      await fetchSettings()
      await fetchEscalades()

    } catch (err: any) {
      setError(`Error while saving: ${err.message || 'Unknown error'}`)
    } finally {
      setSaving(false)
    }
  }

  const stats = {
    active:     escalades.filter(e => e.statut !== 'Resolved').length,
    inProgress: escalades.filter(e => e.statut === 'In progress').length,
    resolved:   escalades.filter(e => e.statut === 'Resolved').length,
    critical:   escalades.filter(e => e.niveau === 'Administrator' && e.statut !== 'Resolved').length,
  }

  const filtered = escalades.filter(e =>
    (!search       || e.machine.toLowerCase().includes(search.toLowerCase())) &&
    (!filterNiveau || e.niveau === filterNiveau) &&
    (!filterStatut || e.statut === filterStatut)
  )

  return (
    <div className="space-y-6">

      {/* ── Header ── */}
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Escalation Management</h1>
          <p className="text-sm text-muted-foreground mt-1">
            Configure delays for Technician, Supervisor, and Administrator notifications
          </p>
        </div>
        <div className="flex gap-2">
          <button onClick={fetchEscalades}
            className="inline-flex items-center gap-2 px-3 py-2 text-sm rounded-lg border border-border text-muted-foreground hover:bg-muted transition-colors">
            ↻ Refresh
          </button>
        </div>
      </div>

      {error && (
        <div className="flex items-center gap-3 px-4 py-3 rounded-lg bg-red-500/10 border border-red-900/50 text-red-400 text-sm">
          <span>⚠</span> {error}
        </div>
      )}
      {success && (
        <div className="flex items-center gap-3 px-4 py-3 rounded-lg bg-emerald-500/10 border border-emerald-900/50 text-emerald-400 text-sm">
          <span>✓</span> {success}
        </div>
      )}

      {/* ── Stats ── */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {([
          { label: 'Active Alerts',  value: stats.active,     sub: `${stats.critical} at Admin level`, dotClass: 'bg-red-500 shadow-[0_0_6px_#ef4444]' },
          { label: 'In Progress',    value: stats.inProgress, sub: 'Technicians assigned',             dotClass: 'bg-amber-500 shadow-[0_0_6px_#f59e0b]' },
          { label: 'Resolved (24h)', value: stats.resolved,   sub: 'Completed tickets',                dotClass: 'bg-green-500 shadow-[0_0_6px_#22c55e]' },
          { label: 'Delay Rules',    value: settings.length,  sub: 'Defined protocols',                dotClass: 'bg-blue-500 shadow-[0_0_6px_#3b82f6]' },
        ]).map(s => (
          <div key={s.label} className="bg-card border border-border rounded-xl p-5">
            <p className="text-[11px] font-semibold uppercase tracking-widest text-muted-foreground mb-3">{s.label}</p>
            <p className="text-3xl font-bold font-mono text-foreground">{s.value}</p>
            <p className="text-xs text-muted-foreground mt-1.5 flex items-center gap-1.5">
              <span className={`w-2 h-2 rounded-full inline-block ${s.dotClass}`} />
              {s.sub}
            </p>
          </div>
        ))}
      </div>

      {/* ── Escalation Rules ── */}
      <div className="bg-card border border-border rounded-xl overflow-hidden">
        <div className="px-6 py-4 border-b border-border">
          <h2 className="text-sm font-semibold text-foreground">Escalation Protocol</h2>
          <p className="text-xs text-muted-foreground mt-0.5">Define time thresholds for automatic role notification</p>
        </div>

        {loading ? (
          <div className="px-6 py-12 text-center text-muted-foreground text-sm">Loading settings…</div>
        ) : (
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border">
                {['Target Level', 'Delay (min)', 'Auto-Escalate To', 'Notification Recipient'].map(h => (
                  <th key={h} className="text-left px-6 py-3 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {settings.map(s => {
                const cfg = NIVEAU_CONFIG[s.niveau] ?? {}
                return (
                  <tr key={s.id} className="border-b border-border/50 hover:bg-muted/30 transition-colors">
                    <td className="px-6 py-3.5"><NiveauBadge niveau={s.niveau} /></td>
                    <td className="px-6 py-3.5">
                      <div className="flex items-center gap-2">
                        <input
                          type="number" min={0} value={s.delaiMinutes}
                          onChange={e => setSettings(prev => prev.map(p => p.id === s.id ? { ...p, delaiMinutes: Number(e.target.value) } : p))}
                          className="w-20 bg-background border border-border rounded-lg px-3 py-1.5 text-sm font-mono focus:outline-none focus:ring-2 focus:ring-primary/30"
                        />
                        <span className="text-xs text-muted-foreground">min</span>
                      </div>
                    </td>
                    <td className="px-6 py-3.5 text-xs text-muted-foreground font-medium">{cfg.next}</td>
                    <td className="px-6 py-3.5 text-xs text-muted-foreground">{cfg.notif}</td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        )}

        <div className="px-6 py-4 border-t border-border bg-muted/20 flex justify-end gap-2">
          <button onClick={fetchSettings} className="px-4 py-2 text-sm rounded-lg border border-border text-muted-foreground hover:bg-muted transition-colors">
            Discard
          </button>
          <button onClick={saveSettings} disabled={saving} className="px-4 py-2 text-sm rounded-lg bg-primary text-primary-foreground font-medium disabled:opacity-50 hover:opacity-90">
            {saving ? 'Saving...' : (success ? 'Saved!' : 'Save Configuration')}
          </button>
        </div>
      </div>

      {/* ── Active Escalations ── */}
      <div className="bg-card border border-border rounded-xl overflow-hidden">
        <div className="px-6 py-4 border-b border-border flex items-center justify-between">
          <div>
            <h2 className="text-sm font-semibold text-foreground">Active Incidents</h2>
            <p className="text-xs text-muted-foreground mt-0.5">Live tracking of ongoing escalations</p>
          </div>
        </div>

        {/* Filters */}
        <div className="px-6 py-3 border-b border-border bg-muted/20 flex gap-3 flex-wrap">
          <input
            type="text" placeholder="Search machine ID..."
            value={search} onChange={e => setSearch(e.target.value)}
            className="flex-1 min-w-[180px] max-w-xs bg-background border border-border rounded-lg px-3 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30"
          />
          <select value={filterNiveau} onChange={e => setFilterNiveau(e.target.value)}
            className="bg-background border border-border rounded-lg px-3 py-1.5 text-sm text-muted-foreground">
            <option value="">All Alert Levels</option>
            {Object.keys(NIVEAU_CONFIG).map(n => <option key={n} value={n}>{n}</option>)}
          </select>
          <select value={filterStatut} onChange={e => setFilterStatut(e.target.value)}
            className="bg-background border border-border rounded-lg px-3 py-1.5 text-sm text-muted-foreground">
            <option value="">All Statuses</option>
            {['Open', 'In progress', 'Resolved'].map(s => <option key={s} value={s}>{s}</option>)}
          </select>
        </div>

        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border">
              {['Machine', 'Current Level', 'Status', 'Created', 'Last Update', ''].map(h => (
                <th key={h} className="text-left px-6 py-3 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.length === 0 ? (
              <tr><td colSpan={6} className="px-6 py-10 text-center text-muted-foreground text-sm">No active incidents found</td></tr>
            ) : filtered.map(e => (
              <tr key={e.id} className="border-b border-border/50 hover:bg-muted/30 transition-colors">
                <td className="px-6 py-3.5 font-mono text-xs text-foreground font-semibold">{e.machine}</td>
                <td className="px-6 py-3.5"><NiveauBadge niveau={e.niveau} /></td>
                <td className="px-6 py-3.5"><StatutBadge statut={e.statut} /></td>
                <td className="px-6 py-3.5 font-mono text-[11px] text-muted-foreground">
                  {new Date(e.createdAt).toLocaleString('en-US', { month: 'short', day: '2-digit', hour: '2-digit', minute: '2-digit' })}
                </td>
                <td className="px-6 py-3.5 font-mono text-[11px] text-muted-foreground">
                  {new Date(e.updatedAt).toLocaleString('en-US', { month: 'short', day: '2-digit', hour: '2-digit', minute: '2-digit' })}
                </td>
                <td className="px-6 py-3.5 text-right">
                  <button className="text-xs px-3 py-1 rounded-lg border border-border text-muted-foreground hover:border-primary hover:text-primary transition-colors">
                    Manage
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}