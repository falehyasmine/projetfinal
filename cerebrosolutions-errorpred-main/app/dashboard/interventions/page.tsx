'use client'

import { Clock, CheckCircle, AlertCircle, User, Calendar, Plus, Loader2, X, FileText } from 'lucide-react'
import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'

interface BackendAlert {
  id: string
  machineName: string
  ligneProduction: string
  priority: 'CRITIQUE' | 'MAJEURE' | 'MINEURE' | 'INFO' | 'ASSISTANCE'
  statut: 'ACTIVE' | 'ACQUITTEE' | 'INTERVENTION' | 'RESOLUE' | 'ANNULEE' | 'DECLENCHEE' | 'EN_COURS'
  description: string | null
  failureCodeId: string | null
  technicienId: string | null
  createdById: string | null
  createdAt: string
  acknowledgedAt: string | null
  startedAt: string | null
  resolvedAt: string | null
  updatedAt: string
  descriptionResolution: string | null
  technicien?: {
    nom: string
    prenom: string
  }
}

interface Intervention {
  id: string
  machine: string
  type: 'critical' | 'assistance' | 'major' | 'minor'
  status: 'scheduled' | 'in-progress' | 'completed'
  technician: string
  scheduledDate: string
  description: string
  estimatedDuration: string
  priority: 'low' | 'medium' | 'high'
  ligne: string
}

interface Machine {
  id: string
  name: string
}

interface ProductionLine {
  id: string
  nom: string
  name?: string
}

export default function InterventionsPage() {
  const router = useRouter()
  const [filter, setFilter] = useState<'all' | 'scheduled' | 'in-progress' | 'completed'>('all')
  const [interventions, setInterventions] = useState<Intervention[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [showModal, setShowModal] = useState(false)
  const [machines, setMachines] = useState<Machine[]>([])
  const [productionLines, setProductionLines] = useState<ProductionLine[]>([])

  const [formData, setFormData] = useState({
    machine: '',
    ligneProduction: '',
    priority: 'NORMAL',
    description: '',
    scheduledDate: new Date().toISOString().split('T')[0]
  })
  const [submitting, setSubmitting] = useState(false)

  const mapStatus = (statut: string): 'scheduled' | 'in-progress' | 'completed' => {
    switch (statut) {
      case 'DECLENCHEE':
      case 'ACQUITTEE':
        return 'scheduled'
      case 'INTERVENTION':
      case 'EN_COURS':
        return 'in-progress'
      case 'RESOLUE':
      case 'ANNULEE':
        return 'completed'
      default:
        return 'scheduled'
    }
  }

  const mapPriority = (priority: string): 'low' | 'medium' | 'high' => {
    switch (priority) {
      case 'CRITIQUE':
        return 'high'
      case 'MAJEURE':
      case 'ASSISTANCE':
        return 'medium'
      case 'MINEURE':
      case 'INFO':
        return 'low'
      default:
        return 'medium'
    }
  }

  const mapType = (priority: string): 'critical' | 'assistance' | 'major' | 'minor' => {
    switch (priority) {
      case 'CRITIQUE':
        return 'critical'
      case 'ASSISTANCE':
        return 'assistance'
      case 'MAJEURE':
        return 'major'
      case 'MINEURE':
      case 'INFO':
        return 'minor'
      default:
        return 'minor'
    }
  }

  const calculateDuration = (startedAt: string | null, resolvedAt: string | null): string => {
    if (!startedAt) return 'Not started'
    if (!resolvedAt) return 'In progress...'
    const start = new Date(startedAt).getTime()
    const end = new Date(resolvedAt).getTime()
    const diffMinutes = Math.floor((end - start) / 1000 / 60)
    if (diffMinutes < 60) {
      return `${diffMinutes} minutes`
    } else {
      const hours = Math.floor(diffMinutes / 60)
      const minutes = diffMinutes % 60
      return `${hours}h ${minutes}m`
    }
  }

  const formatDate = (dateString: string): string => {
    const date = new Date(dateString)
    return date.toLocaleString('en-GB', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  useEffect(() => {
    const fetchProductionLines = async () => {
      try {
        const response = await fetch('/api/production-lines', { credentials: 'include' })
        const data = await response.json()
        let linesList: ProductionLine[] = []
        if (Array.isArray(data)) {
          linesList = data
        } else if (data.data && Array.isArray(data.data)) {
          linesList = data.data
        }
        setProductionLines(linesList)
        if (linesList.length > 0 && !formData.ligneProduction) {
          setFormData(prev => ({ ...prev, ligneProduction: linesList[0].nom }))
        }
      } catch (err) {
        console.error('Error loading production lines:', err)
      }
    }

    const fetchMachinesFromAlerts = async () => {
      try {
        const response = await fetch('/api/alerts', { credentials: 'include' })
        const data = await response.json()
        const alerts = data.data || data || []
        const uniqueMachines = [...new Set(alerts.map((a: BackendAlert) => a.machineName))]
          .filter(Boolean)
          .map((name, index) => ({ id: `machine-${index}`, name: name as string }))
        setMachines(uniqueMachines)
        if (uniqueMachines.length > 0 && !formData.machine) {
          setFormData(prev => ({ ...prev, machine: uniqueMachines[0].name }))
        }
      } catch (err) {
        console.error('Error loading machines:', err)
      }
    }

    fetchProductionLines()
    fetchMachinesFromAlerts()
  }, [])

  useEffect(() => {
    const fetchInterventions = async () => {
      try {
        setLoading(true)
        setError(null)
        const response = await fetch('/api/alerts', {
          credentials: 'include',
          headers: { 'Content-Type': 'application/json' }
        })
        if (response.status === 401) {
          window.location.href = '/login'
          return
        }
        if (!response.ok) {
          throw new Error(`Error loading interventions: ${response.status}`)
        }
        const data = await response.json()
        const alerts = data.data || data || []
        alerts.sort((a: BackendAlert, b: BackendAlert) => {
          return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
        })
        const mappedInterventions: Intervention[] = alerts.map((alert: BackendAlert) => ({
          id: alert.id,
          machine: alert.machineName,
          type: mapType(alert.priority),
          status: mapStatus(alert.statut),
          technician: alert.technicien
            ? `${alert.technicien.prenom} ${alert.technicien.nom}`
            : 'Unassigned',
          scheduledDate: formatDate(alert.createdAt),
          description: alert.description || `${alert.priority} alert on ${alert.machineName}`,
          estimatedDuration: calculateDuration(alert.startedAt, alert.resolvedAt),
          priority: mapPriority(alert.priority),
          ligne: alert.ligneProduction
        }))
        setInterventions(mappedInterventions)
      } catch (err) {
        console.error('Error loading interventions:', err)
        setError(err instanceof Error ? err.message : 'Unknown error')
      } finally {
        setLoading(false)
      }
    }

    fetchInterventions()
    const interval = setInterval(fetchInterventions, 30000)
    return () => clearInterval(interval)
  }, [])

  const handleScheduleIntervention = async (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitting(true)
    try {
      const response = await fetch('/api/alerts/triggers', {
        method: 'POST',
        credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          machineName: formData.machine,
          ligneProduction: formData.ligneProduction,
          priority: formData.priority,
          description: formData.description,
          scheduledDate: formData.scheduledDate
        })
      })
      if (!response.ok) {
        const errorData = await response.json()
        throw new Error(errorData.error || 'Error scheduling intervention')
      }
      setFormData({
        machine: machines.length > 0 ? machines[0].name : '',
        ligneProduction: productionLines.length > 0 ? productionLines[0].nom : '',
        priority: 'NORMAL',
        description: '',
        scheduledDate: new Date().toISOString().split('T')[0]
      })
      setShowModal(false)
      window.location.reload()
    } catch (err) {
      console.error('Error:', err)
      alert(err instanceof Error ? err.message : 'Error scheduling intervention')
    } finally {
      setSubmitting(false)
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'scheduled':
        return <Clock className="w-5 h-5 text-status-warning" />
      case 'in-progress':
        return <AlertCircle className="w-5 h-5 text-status-warning" />
      case 'completed':
        return <CheckCircle className="w-5 h-5 text-status-ok" />
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'scheduled':
        return 'bg-status-warning/10 border-l-4 border-status-warning'
      case 'in-progress':
        return 'bg-status-warning/10 border-l-4 border-status-warning'
      case 'completed':
        return 'bg-status-ok/10 border-l-4 border-status-ok'
    }
  }

  const getPriorityBadge = (priority: string) => {
    switch (priority) {
      case 'high':
        return 'bg-status-critical/20 text-status-critical border border-status-critical/30'
      case 'medium':
        return 'bg-status-warning/20 text-status-warning border border-status-warning/30'
      case 'low':
        return 'bg-status-ok/20 text-status-ok border border-status-ok/30'
    }
  }

  const filterInterventions = () => {
    return interventions.filter((int) => {
      if (filter === 'scheduled') return int.status === 'scheduled'
      if (filter === 'in-progress') return int.status === 'in-progress'
      if (filter === 'completed') return int.status === 'completed'
      return true
    })
  }

  const filtered = filterInterventions()
  const inProgressCount = interventions.filter((i) => i.status === 'in-progress').length
  const scheduledCount = interventions.filter((i) => i.status === 'scheduled').length
  const completedCount = interventions.filter((i) => i.status === 'completed').length

  if (loading) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="flex flex-col items-center gap-4">
          <Loader2 className="w-8 h-8 animate-spin text-primary" />
          <p className="text-muted-foreground">Loading interventions...</p>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="flex flex-col items-center gap-4 text-center">
          <AlertCircle className="w-12 h-12 text-status-critical" />
          <div>
            <h2 className="text-xl font-bold text-foreground mb-2">Loading Error</h2>
            <p className="text-muted-foreground">{error}</p>
          </div>
          <button
            onClick={() => window.location.reload()}
            className="px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90"
          >
            Retry
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">

      {/* Schedule Intervention Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-card border border-border rounded-lg p-6 w-full max-w-md mx-4">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-bold text-foreground">Schedule Intervention</h2>
              <button
                onClick={() => setShowModal(false)}
                className="text-muted-foreground hover:text-foreground"
              >
                <X size={24} />
              </button>
            </div>

            <form onSubmit={handleScheduleIntervention} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-foreground mb-1">Machine</label>
                <select
                  value={formData.machine}
                  onChange={(e) => setFormData({ ...formData, machine: e.target.value })}
                  className="w-full px-3 py-2 bg-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  required
                >
                  <option value="">Select a machine</option>
                  {machines.map((machine) => (
                    <option key={machine.id} value={machine.name}>{machine.name}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-1">Production Line</label>
                <select
                  value={formData.ligneProduction}
                  onChange={(e) => setFormData({ ...formData, ligneProduction: e.target.value })}
                  className="w-full px-3 py-2 bg-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  required
                >
                  <option value="">Select a production line</option>
                  {productionLines.map((line) => (
                    <option key={line.id} value={line.nom}>{line.nom}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-1">Scheduled Date</label>
                <input
                  type="date"
                  value={formData.scheduledDate}
                  onChange={(e) => setFormData({ ...formData, scheduledDate: e.target.value })}
                  className="w-full px-3 py-2 bg-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-1">Priority</label>
                <select
                  value={formData.priority}
                  onChange={(e) => setFormData({ ...formData, priority: e.target.value })}
                  className="w-full px-3 py-2 bg-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  required
                >
                  <option value="CRITIQUE">Critical</option>
                  <option value="ASSISTANCE">Assistance</option>
                  <option value="NORMAL">Normal</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-1">Description</label>
                <textarea
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  className="w-full px-3 py-2 bg-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  rows={3}
                  placeholder="Describe the intervention..."
                />
              </div>

              <div className="flex gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="flex-1 px-4 py-2 border border-border text-foreground rounded-lg hover:bg-muted"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="flex-1 px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 disabled:opacity-50"
                >
                  {submitting ? 'Scheduling...' : 'Schedule'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Maintenance Schedule</h1>
          <p className="text-muted-foreground mt-1">Plan and track all maintenance interventions</p>
        </div>
        <button
          onClick={() => setShowModal(true)}
          className="flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors"
        >
          <Plus size={18} />
          <span>Schedule Intervention</span>
        </button>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-card border border-border rounded-lg p-4">
          <p className="text-xs text-muted-foreground mb-2">Total Interventions</p>
          <p className="text-2xl font-bold text-foreground">{interventions.length}</p>
        </div>
        <div className="bg-card border border-border rounded-lg p-4 border-l-4 border-l-status-critical">
          <p className="text-xs text-muted-foreground mb-2">In Progress</p>
          <p className="text-2xl font-bold text-status-critical">{inProgressCount}</p>
        </div>
        <div className="bg-card border border-border rounded-lg p-4 border-l-4 border-l-status-warning">
          <p className="text-xs text-muted-foreground mb-2">Scheduled</p>
          <p className="text-2xl font-bold text-status-warning">{scheduledCount}</p>
        </div>
        <div className="bg-card border border-border rounded-lg p-4 border-l-4 border-l-status-ok">
          <p className="text-xs text-muted-foreground mb-2">Completed</p>
          <p className="text-2xl font-bold text-status-ok">{completedCount}</p>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-2">
        {(['all', 'scheduled', 'in-progress', 'completed'] as const).map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`px-3 py-1.5 rounded-full text-sm font-medium transition-colors capitalize ${
              filter === f
                ? 'bg-primary text-primary-foreground'
                : 'bg-muted text-muted-foreground hover:bg-muted/80'
            }`}
          >
            {f.replace('-', ' ')}
          </button>
        ))}
      </div>

      {/* Interventions List */}
      <div className="space-y-4">
        {filtered.length > 0 ? (
          filtered.map((intervention) => (
            <div
              key={intervention.id}
              className={`bg-card border rounded-lg p-6 ${getStatusColor(intervention.status)}`}
            >
              {/* Card Header */}
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 mb-4">
                <div className="flex items-start gap-3 flex-1">
                  {getStatusIcon(intervention.status)}
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="text-lg font-bold text-foreground">{intervention.machine}</h3>
                      <span className={`text-xs font-semibold px-2 py-1 rounded ${getPriorityBadge(intervention.priority)} capitalize`}>
                        {intervention.priority}
                      </span>
                    </div>
                    <p className="text-sm text-muted-foreground capitalize">{intervention.type}</p>
                  </div>
                </div>
                <span className={`text-sm font-semibold px-3 py-1 rounded-full capitalize ${
                  intervention.status === 'completed'
                    ? 'bg-status-ok/20 text-status-ok'
                    : intervention.status === 'in-progress'
                      ? 'bg-status-warning/20 text-status-warning'
                      : 'bg-muted text-muted-foreground'
                }`}>
                  {intervention.status.replace('-', ' ')}
                </span>
              </div>

              {/* Meta Info */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-4">
                <div className="flex items-center gap-2">
                  <User size={16} className="text-muted-foreground" />
                  <span className="text-sm text-muted-foreground">{intervention.technician}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Calendar size={16} className="text-muted-foreground" />
                  <span className="text-sm text-muted-foreground">{intervention.scheduledDate}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock size={16} className="text-muted-foreground" />
                  <span className="text-sm text-muted-foreground">{intervention.estimatedDuration}</span>
                </div>
                <div>
                  <span className="text-xs text-muted-foreground">ID: {intervention.id}</span>
                </div>
              </div>

              {/* Issue Description Button → navigate to failure code page */}
              <div className="flex gap-2">
                <button
                  onClick={() => router.push(
                    `/dashboard/failure-codes?alertId=${intervention.id}&machineName=${encodeURIComponent(intervention.machine)}&ligneProduction=${encodeURIComponent(intervention.ligne)}`
                  )}
                  className="flex items-center gap-2 px-6 py-3 bg-green-600 hover:bg-green-700 text-white rounded-lg text-base font-semibold transition-colors shadow-sm"
                >
                  <FileText size={18} />
                  Issue Description
                </button>
              </div>
            </div>
          ))
        ) : (
          <div className="bg-card border border-border rounded-lg p-8 text-center">
            <p className="text-muted-foreground">No interventions in this status</p>
          </div>
        )}
      </div>
    </div>
  )
}