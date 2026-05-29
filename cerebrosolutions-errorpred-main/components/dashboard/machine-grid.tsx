'use client'

import { AlertCircle, CheckCircle, AlertTriangle, Thermometer, Gauge, Zap, Clock, Activity } from 'lucide-react'
import { useState, useEffect } from 'react'

interface Machine {
  id: string
  nom: string
  ligneProduction: string
  isActive: boolean
  dernierEtat?: string
}

interface SensorData {
  avgAirTempK: number
  avgMachineTempK: number
  avgMotorRPM: number
  avgToolWear: number
  avgTorqueNm: number
}

interface KPIs {
  mtta: number
  mttr: number
  mtbf: number
  availability: number
  totalAlertes: number
}

interface Alert {
  id: string
  createdAt: string
  acknowledgedAt?: string
  resolvedAt?: string
  statut: string
  priority: string
}

interface Props {
  kpis?: KPIs
  sensorStats?: SensorData
}

type Mode = 'reporting' | 'maintenance'
type Period = 'today' | '7days' | '30days' | 'quarter'

export function MachineGrid({ kpis, sensorStats }: Props) {
  const [machines, setMachines] = useState<Machine[]>([])
  const [loading, setLoading] = useState(true)
  const [mode, setMode] = useState<Mode>(() => {
    if (typeof window !== 'undefined') {
      return (localStorage.getItem('kpi-mode') as Mode) || 'reporting'
    }
    return 'reporting'
  })
  const [period, setPeriod] = useState<Period>(() => {
    if (typeof window !== 'undefined') {
      return (localStorage.getItem('kpi-period') as Period) || '7days'
    }
    return '7days'
  })
  const [alerts, setAlerts] = useState<Alert[]>([])
  const [calculatedKpis, setCalculatedKpis] = useState<KPIs | null>(null)
  const [previousKpis, setPreviousKpis] = useState<KPIs | null>(null)
  const [lastIncident, setLastIncident] = useState<Date | null>(null)

  useEffect(() => {
    fetchMachines()
    fetchAlerts()
  }, [])

  useEffect(() => {
    if (typeof window !== 'undefined') {
      localStorage.setItem('kpi-mode', mode)
    }
  }, [mode])

  useEffect(() => {
    if (typeof window !== 'undefined') {
      localStorage.setItem('kpi-period', period)
    }
  }, [period])

  useEffect(() => {
    if (alerts.length > 0) {
      calculateKPIs()
    }
  }, [alerts, mode, period])

  async function fetchMachines() {
    try {
      const response = await fetch('/api/machines', {
        credentials: 'include',
      })

      if (response.ok) {
        const data = await response.json()
        setMachines(data.filter((m: Machine) => m.isActive))
      }
    } catch (error) {
      console.warn('⚠️ Could not fetch machines:', error)
    } finally {
      setLoading(false)
    }
  }

  async function fetchAlerts() {
    try {
      const response = await fetch('/api/alerts', {
        credentials: 'include',
      })

      if (response.ok) {
        const data = await response.json()
        setAlerts(data)
      }
    } catch (error) {
      console.warn('⚠️ Could not fetch alerts:', error)
    }
  }

  function getDateRange(p: Period): { start: Date; end: Date } {
    const now = new Date()
    const end = new Date(now)
    let start = new Date(now)

    switch (p) {
      case 'today':
        start.setHours(0, 0, 0, 0)
        break
      case '7days':
        start.setDate(start.getDate() - 7)
        break
      case '30days':
        start.setDate(start.getDate() - 30)
        break
      case 'quarter':
        start.setMonth(start.getMonth() - 3)
        break
    }

    return { start, end }
  }

  function getPreviousDateRange(p: Period): { start: Date; end: Date } {
    const { start, end } = getDateRange(p)
    const duration = end.getTime() - start.getTime()
    
    return {
      start: new Date(start.getTime() - duration),
      end: new Date(start.getTime())
    }
  }

  function calculateKPIs() {
    if (mode === 'reporting') {
      calculateReportingKPIs()
    } else {
      calculateMaintenanceKPIs()
    }
  }

  function calculateReportingKPIs() {
    const { start, end } = getDateRange(period)
    const prevRange = getPreviousDateRange(period)

    // Filter alerts for current period
    const periodAlerts = alerts.filter(a => {
      const created = new Date(a.createdAt)
      return created >= start && created <= end
    })

    // Filter alerts for previous period
    const prevAlerts = alerts.filter(a => {
      const created = new Date(a.createdAt)
      return created >= prevRange.start && created <= prevRange.end
    })

    // Calculate current KPIs
    const currentKpis = calculateKPIsFromAlerts(periodAlerts, start, end)
    setCalculatedKpis(currentKpis)

    // Calculate previous KPIs for comparison
    const prevKpis = calculateKPIsFromAlerts(prevAlerts, prevRange.start, prevRange.end)
    setPreviousKpis(prevKpis)
  }

  function calculateKPIsFromAlerts(alertsList: Alert[], start: Date, end: Date): KPIs {
    let totalMTTA = 0
    let countMTTA = 0
    let totalMTTR = 0
    let countMTTR = 0
    let failures = 0

    alertsList.forEach(alert => {
      const created = new Date(alert.createdAt)
      
      // MTTA: time to acknowledge
      if (alert.acknowledgedAt) {
        const acked = new Date(alert.acknowledgedAt)
        totalMTTA += (acked.getTime() - created.getTime()) / 60000 // Convert to minutes
        countMTTA++
      }

      // MTTR: time to resolve
      if (alert.resolvedAt) {
        const resolved = new Date(alert.resolvedAt)
        totalMTTR += (resolved.getTime() - created.getTime()) / 60000
        countMTTR++
      }

      // Count failures (critical alerts)
      if (alert.priority === 'CRITIQUE') {
        failures++
      }
    })

    const mtta = countMTTA > 0 ? totalMTTA / countMTTA : 0
    const mttr = countMTTR > 0 ? totalMTTR / countMTTR : 0
    
    // MTBF: total operating time / number of failures
    const totalTimeMinutes = (end.getTime() - start.getTime()) / 60000
    const mtbf = failures > 0 ? totalTimeMinutes / failures : totalTimeMinutes

    // Availability = MTBF / (MTBF + MTTR) * 100
    const availability = mtbf + mttr > 0 ? (mtbf / (mtbf + mttr)) * 100 : 100

    return {
      mtta: Math.round(mtta * 10) / 10,
      mttr: Math.round(mttr * 10) / 10,
      mtbf: Math.round(mtbf * 10) / 10,
      availability: Math.round(availability * 10) / 10,
      totalAlertes: alertsList.length
    }
  }

  function calculateMaintenanceKPIs() {
    // Sort alerts by date (most recent first)
    const sortedAlerts = [...alerts].sort(
      (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    )

    // Find resolved alerts sorted by resolvedAt
    const resolvedAlerts = alerts
      .filter(a => a.resolvedAt)
      .sort((a, b) => new Date(b.resolvedAt!).getTime() - new Date(a.resolvedAt!).getTime())

    const lastResolved = resolvedAlerts[0]
    
    if (lastResolved) {
      setLastIncident(new Date(lastResolved.resolvedAt!))
    }

    // MTTA from latest alert
    const latestAlert = sortedAlerts[0]
    let mtta = 0
    if (latestAlert?.acknowledgedAt) {
      const created = new Date(latestAlert.createdAt)
      const acked = new Date(latestAlert.acknowledgedAt)
      mtta = (acked.getTime() - created.getTime()) / 60000
    }

    // MTTR = moyenne du temps de résolution des 2 dernières alertes résolues
    let mttr = 0
    const last2Resolved = resolvedAlerts.slice(0, 2)
    if (last2Resolved.length > 0) {
      let totalMTTR = 0
      last2Resolved.forEach(alert => {
        const created = new Date(alert.createdAt)
        const resolved = new Date(alert.resolvedAt!)
        totalMTTR += (resolved.getTime() - created.getTime()) / 60000
      })
      mttr = totalMTTR / last2Resolved.length
    }

    // MTBF = moyenne du temps entre les pannes (basé sur les 2 dernières pannes)
    // Formule: temps entre panne N et panne N-1
    let mtbf = 0
    if (resolvedAlerts.length >= 2) {
      // Calculer le temps entre les créations des 2 dernières pannes
      const panne1 = new Date(resolvedAlerts[0].createdAt)
      const panne2 = new Date(resolvedAlerts[1].createdAt)
      mtbf = Math.abs(panne1.getTime() - panne2.getTime()) / 60000
    } else if (resolvedAlerts.length === 1) {
      // S'il n'y a qu'une seule panne, MTBF = temps depuis le début jusqu'à cette panne
      mtbf = kpis?.mtbf || 0
    }

    // Availability = MTBF / (MTBF + MTTR) × 100
    const availability = mtbf + mttr > 0 ? (mtbf / (mtbf + mttr)) * 100 : 100

    setCalculatedKpis({
      mtta: Math.round(mtta * 10) / 10,
      mttr: Math.round(mttr * 10) / 10,
      mtbf: Math.round(mtbf * 10) / 10,
      availability: Math.round(availability * 10) / 10,
      totalAlertes: alerts.length
    })
    setPreviousKpis(null)
  }

  function formatDelta(current: number, previous: number | undefined): { value: string; positive: boolean } | null {
    if (previous === undefined || previous === 0) return null
    const delta = current - previous
    return {
      value: `${delta >= 0 ? '+' : ''}${delta.toFixed(1)}`,
      positive: delta <= 0 // For response times, lower is better
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'OPERATIONNEL':
        return <CheckCircle className="w-5 h-5 text-green-600" />
      case 'ALERTE':
        return <AlertTriangle className="w-5 h-5 text-yellow-600" />
      case 'PANNE':
        return <AlertCircle className="w-5 h-5 text-red-600" />
      default:
        return <CheckCircle className="w-5 h-5 text-gray-600" />
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary" />
      </div>
    )
  }

  const displayKpis = calculatedKpis || kpis || {
    mtta: 0,
    mttr: 0,
    mtbf: 0,
    availability: 0,
    totalAlertes: 0,
  }

  const periodLabels: Record<Period, string> = {
    today: "Aujourd'hui",
    '7days': '7 derniers jours',
    '30days': '30 derniers jours',
    quarter: 'Ce trimestre'
  }

  return (
    <div className="space-y-6">
      {/* Mode Toggle & Period Selector */}
      <div className="bg-white border border-gray-200 rounded-lg p-4">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          {/* Segmented Control */}
          <div className="flex bg-gray-100 rounded-lg p-1">
            <button
              onClick={() => setMode('reporting')}
              className={`flex items-center gap-2 px-4 py-2 rounded-md text-sm font-medium transition-all ${
                mode === 'reporting'
                  ? 'bg-white text-blue-600 shadow-sm'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              <Clock size={16} />
              Reporting
            </button>
            <button
              onClick={() => setMode('maintenance')}
              className={`flex items-center gap-2 px-4 py-2 rounded-md text-sm font-medium transition-all ${
                mode === 'maintenance'
                  ? 'bg-white text-green-600 shadow-sm'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              <Activity size={16} />
              Maintenance
            </button>
          </div>

          {/* Period Selector or Live Badge */}
          {mode === 'reporting' ? (
            <select
              value={period}
              onChange={(e) => setPeriod(e.target.value as Period)}
              className="px-4 py-2 bg-white border border-gray-300 rounded-lg text-sm font-medium text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="today">Aujourd'hui</option>
              <option value="7days">7 derniers jours</option>
              <option value="30days">30 derniers jours</option>
              <option value="quarter">Ce trimestre</option>
            </select>
          ) : (
            <div className="flex flex-col items-end gap-1">
              <div className="flex items-center gap-2 px-3 py-1.5 bg-green-100 border border-green-300 rounded-full">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
                </span>
                <span className="text-sm font-semibold text-green-700">LIVE</span>
              </div>
              {lastIncident && (
                <span className="text-xs text-gray-500">
                  Dernière panne: {lastIncident.toLocaleString('fr-FR')}
                </span>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Global KPIs Card */}
      <div className="bg-white border border-blue-200 rounded-lg p-4 bg-gradient-to-br from-blue-50 to-indigo-50">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-sm font-bold text-gray-900">
            {machines.length > 0 ? `${machines[0].nom} — ` : 'Machine 1 — '}
            {mode === 'reporting' ? `Performance (${periodLabels[period]})` : 'Performance (Live)'}
          </h3>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {/* MTTA */}
          <div className="text-center p-3 bg-white rounded border border-blue-100">
            <p className="text-xs text-gray-600 mb-1">MTTA</p>
            <p className="text-lg font-bold text-blue-900">
              {displayKpis.mtta.toFixed(1)} <span className="text-xs">min</span>
            </p>
          </div>

          {/* MTTR */}
          <div className="text-center p-3 bg-white rounded border border-blue-100">
            <p className="text-xs text-gray-600 mb-1">MTTR</p>
            {displayKpis.mttr === -1 ? (
              <p className="text-lg font-bold text-gray-400">—</p>
            ) : (
              <p className="text-lg font-bold text-blue-900">
                {displayKpis.mttr.toFixed(1)} <span className="text-xs">min</span>
              </p>
            )}
          </div>

          {/* MTBF */}
          <div className="text-center p-3 bg-white rounded border border-blue-100">
            <p className="text-xs text-gray-600 mb-1">MTBF</p>
            <p className="text-lg font-bold text-blue-900">
              {displayKpis.mtbf.toFixed(1)} <span className="text-xs">min</span>
            </p>
          </div>

          {/* Availability */}
          <div className="text-center p-3 bg-white rounded border border-blue-100">
            <p className="text-xs text-gray-600 mb-1">Availability</p>
            {displayKpis.availability === -1 ? (
              <p className="text-lg font-bold text-gray-400">—</p>
            ) : (
              <p className="text-lg font-bold text-green-600">
                {displayKpis.availability.toFixed(1)} <span className="text-xs">%</span>
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

