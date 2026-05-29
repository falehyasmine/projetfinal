'use client'

import { useEffect, useMemo, useState } from 'react'
import {
  Brain,
  TrendingUp,
  AlertTriangle,
  CheckCircle,
  Zap,
  BarChart3,
  Clock,
} from 'lucide-react'
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts'
import { fetchWithRefresh } from '../../lib/fetchWithRefresh'

const fallbackTrendData = [
  { day: 'Mon', count: 1 },
  { day: 'Tue', count: 0 },
  { day: 'Wed', count: 2 },
  { day: 'Thu', count: 1 },
  { day: 'Fri', count: 3 },
  { day: 'Sat', count: 1 },
  { day: 'Sun', count: 0 },
]

type WeeklyFailurePoint = { day: string; count: number }

type PredictionRecord = {
  predictedClass: number | null
  predictedLabel: string | null
  typePredit: string | null
  confidence: number | null
  estimatedFailureAt: string | null
  trigger: string | null
  actionRequired: string | null
  details?: {
    anomaly_type?: string
    anomalyType?: string
    anomaly_label?: string
    anomalyLabel?: string
    severity?: string | number
    anomaly_severity?: string | number
    anomalySeverity?: string | number
    is_anomaly?: boolean
    anomaly_score?: number
  } | null
  createdAt: string
}

type PredictionSummary = {
  machine: {
    id: string
    nom: string
    ligne?: { nom: string }
  } | null
  latestPrediction: PredictionRecord | null
  latestAnomaly: PredictionRecord | null
  weeklyFailures: {
    data: WeeklyFailurePoint[]
    total: number
    peakDay: string | null
  } | null
  updatedAt: string
}

export default function IntelligentControlPage() {
  const [summary, setSummary] = useState<PredictionSummary | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let mounted = true

    const fetchSummary = async () => {
      try {
        const response = await fetchWithRefresh('/api/predictions/intelligent-control')
        if (!response.ok) return
        const data: PredictionSummary = await response.json()
        if (mounted) setSummary(data)
      } catch (error) {
        console.error('Erreur fetch predictions:', error)
      } finally {
        if (mounted) setLoading(false)
      }
    }

    fetchSummary()
    const interval = setInterval(fetchSummary, 15000)
    return () => {
      mounted = false
      clearInterval(interval)
    }
  }, [])

  const failureTrendData = useMemo(() => {
    const data = summary?.weeklyFailures?.data
    return data && data.length > 0 ? data : fallbackTrendData
  }, [summary])

  const totalWeeklyFailures = useMemo(
    () => failureTrendData.reduce((sum, item) => sum + item.count, 0),
    [failureTrendData],
  )

  const peakFailureDay = useMemo(
    () =>
      failureTrendData.reduce(
        (max, item) => (item.count > max.count ? item : max),
        failureTrendData[0],
      ),
    [failureTrendData],
  )

  const pred = summary?.latestPrediction ?? null
  const anom = summary?.latestAnomaly ?? null
  const machineName = summary?.machine?.nom ?? 'Machine 1'
  const machineLine = summary?.machine?.ligne?.nom ?? 'Ligne 1'

  // ─── BLOC 1 : Predicted failure (modèle ML uniquement) ──────────────────────
  const predictionLabel = pred?.predictedLabel ?? pred?.typePredit ?? null

  const hasPrediction = Boolean(pred)

  const isFailurePrediction = Boolean(
    (pred?.predictedClass != null && pred.predictedClass !== 0) ||
      (predictionLabel && predictionLabel !== 'Normal'),
  )

  const predictedFailureType = hasPrediction
    ? (predictionLabel ?? 'Type inconnu')
    : '—'

  const windowHours = useMemo(() => {
    const source = pred?.estimatedFailureAt
    if (!source) return null
    const match = source.match(/dans ~([0-9.]+)h/i)
    if (!match) return null
    const parsed = parseFloat(match[1])
    return Number.isNaN(parsed) ? null : parsed
  }, [pred?.estimatedFailureAt])

  const predictedFailureDate = hasPrediction
    ? (pred?.estimatedFailureAt ?? '—')
    : '—'

  const maintenanceHint = hasPrediction
    ? windowHours != null
      ? `Estimated critical window: ${windowHours} hours`
      : (pred?.actionRequired ?? '—')
    : '—'

  // ─── BLOC 2 : Real-time anomaly (détecteur MQTT uniquement) ─────────────────
  const isAnomaly = Boolean(
    anom?.details?.is_anomaly === true ||
    anom?.trigger?.toLowerCase().includes('anomal'),
  )

  const anomalyType =
    anom?.details?.anomaly_type ??
    anom?.details?.anomalyType ??
    anom?.details?.anomaly_label ??
    anom?.details?.anomalyLabel ??
    anom?.trigger ??
    'Anomaly detected'

  const anomalySeverity =
    anom?.details?.severity ??
    anom?.details?.anomaly_severity ??
    anom?.details?.anomalySeverity ??
    null

  const anomalyLastCheck = anom?.createdAt
    ? new Date(anom.createdAt).toLocaleString('fr-FR')
    : 'Real-time'

  // ─── Statut global ────────────────────────────────────────────────────────────
  const isOperational = !isFailurePrediction && !isAnomaly

  return (
    <div className="relative space-y-8">
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute -top-24 right-0 h-72 w-72 rounded-full bg-gradient-to-br from-blue-400/20 via-cyan-400/10 to-emerald-400/20 blur-3xl" />
        <div className="absolute -bottom-28 left-0 h-72 w-72 rounded-full bg-gradient-to-br from-purple-400/20 via-fuchsia-400/10 to-orange-400/20 blur-3xl" />
      </div>

      {/* Header */}
      <div className="space-y-3">
        <h1 className="text-4xl font-extrabold tracking-tight">
          <span className="inline-flex items-center gap-3">
            <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-500 to-cyan-500 text-white shadow-lg">
              <Brain size={24} />
            </span>
            <span className="bg-gradient-to-r from-blue-600 via-cyan-500 to-emerald-500 bg-clip-text text-transparent">
              Intelligent Control
            </span>
          </span>
        </h1>
        <p className="text-muted-foreground max-w-2xl">
          AI-powered machine monitoring and predictive analytics for proactive maintenance.
        </p>
        {loading && !summary && (
          <p className="text-xs text-muted-foreground">Loading data...</p>
        )}
      </div>

      {/* Machine Info Card */}
      <div className="bg-gradient-to-r from-primary/10 via-blue-50 to-cyan-50 border border-primary/20 rounded-2xl p-6 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold text-foreground">
              {machineLine ? `${machineName} ${machineLine}` : machineName}
            </h2>
            <p className="text-muted-foreground mt-1">
              {machineLine ? `${machineLine} - Active Monitoring` : 'Active Monitoring'}
            </p>
          </div>
          <div className="text-right">
            <p className="text-xs text-muted-foreground">Current Status</p>
            <div className="flex items-center gap-2 mt-1">
              {isOperational ? (
                <>
                  <CheckCircle size={20} className="text-green-500" />
                  <span className="text-lg font-bold text-green-600">Operational</span>
                </>
              ) : (
                <>
                  <AlertTriangle size={20} className="text-red-500" />
                  <span className="text-lg font-bold text-red-600">Alert</span>
                </>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        <div className="rounded-2xl border border-border bg-card/80 p-4 shadow-sm backdrop-blur">
          <p className="text-xs uppercase tracking-wide text-muted-foreground">Predicted failure</p>
          <p className="mt-2 text-xl font-bold text-foreground">{predictedFailureType}</p>
          <p className="mt-1 text-xs text-muted-foreground">{predictedFailureDate}</p>
        </div>
        <div className="rounded-2xl border border-border bg-card/80 p-4 shadow-sm backdrop-blur">
          <p className="text-xs uppercase tracking-wide text-muted-foreground">Real-time status</p>
          <p className="mt-2 text-xl font-bold text-foreground">
            {isAnomaly ? 'Alert' : 'Stable'}
          </p>
          <p className="mt-1 text-xs text-muted-foreground">{anomalyLastCheck}</p>
        </div>
        <div className="rounded-2xl border border-border bg-card/80 p-4 shadow-sm backdrop-blur">
          <p className="text-xs uppercase tracking-wide text-muted-foreground">Failures (7 days)</p>
          <p className="mt-2 text-xl font-bold text-foreground">{totalWeeklyFailures} total</p>
          <p className="mt-1 text-xs text-muted-foreground">Peak: {peakFailureDay.day}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

        {/* ── Predicted Failure (ML model) ── */}
        <div className="bg-gradient-to-br from-purple-500/10 via-card to-blue-500/10 border border-border/60 rounded-2xl p-6 shadow-sm">
          <div className="h-1 w-full rounded-full bg-gradient-to-r from-purple-500 via-blue-500 to-cyan-500 mb-6" />
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 bg-purple-100 rounded-lg">
              <TrendingUp size={20} className="text-purple-600" />
            </div>
            <h3 className="text-xl font-bold text-foreground">Predicted failure</h3>
          </div>

          <div className="grid grid-cols-1 gap-4">
            <div className="bg-card/80 rounded-xl p-4 border border-border/60">
              <p className="text-xs text-muted-foreground">Failure type</p>
              <p className="text-lg font-bold text-foreground mt-1">{predictedFailureType}</p>
            </div>
            <div className="bg-card/80 rounded-xl p-4 border border-border/60 flex items-center justify-between gap-4">
              <div>
                <p className="text-xs text-muted-foreground">Expected date</p>
                <p className="text-lg font-bold text-foreground mt-1">{predictedFailureDate}</p>
              </div>
              <div className="flex items-center gap-2 text-xs text-blue-600">
                <Clock size={14} />
                <span>Estimate</span>
              </div>
            </div>
            <div className="bg-orange-50/80 border border-orange-200 rounded-xl p-3 flex items-start gap-3">
              <AlertTriangle size={16} className="text-orange-600 mt-0.5 flex-shrink-0" />
              <div>
                <p className="text-xs font-medium text-orange-700">Recommended maintenance</p>
                <p className="text-xs text-orange-600 mt-1">{maintenanceHint}</p>
              </div>
            </div>
          </div>
        </div>

        {/* ── Real-time anomaly (MQTT detector) ── */}
        <div className="bg-gradient-to-br from-red-500/10 via-card to-orange-500/10 border border-border/60 rounded-2xl p-6 shadow-sm">
          <div className="h-1 w-full rounded-full bg-gradient-to-r from-red-500 via-orange-500 to-amber-500 mb-6" />
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 bg-red-100 rounded-lg">
              <Zap size={20} className="text-red-600" />
            </div>
            <h3 className="text-xl font-bold text-foreground">Real-time anomaly</h3>
          </div>

          <div className="space-y-4">
            {/* Status row */}
            <div className="bg-card/80 rounded-xl p-4 border border-border/60 flex items-center justify-between">
              <div>
                <p className="text-xs text-muted-foreground">Status</p>
                <div className="flex items-center gap-2 mt-1">
                  {isAnomaly ? (
                    <>
                      <AlertTriangle size={16} className="text-red-600" />
                      <span className="text-sm font-bold text-red-600">Alert</span>
                    </>
                  ) : (
                    <>
                      <CheckCircle size={16} className="text-green-600" />
                      <span className="text-sm font-bold text-green-600">Stable</span>
                    </>
                  )}
                </div>
              </div>
              <div className="text-xs text-muted-foreground">{anomalyLastCheck}</div>
            </div>

            {/* Anomaly details */}
            {isAnomaly ? (
              <div className="bg-card/80 rounded-xl p-4 border border-border/60 space-y-2">
                <div>
                  <p className="text-xs text-muted-foreground">Type</p>
                  <p className="text-sm font-semibold text-foreground mt-0.5">{anomalyType}</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Severity</p>
                  <p className="text-sm font-semibold text-red-600 mt-0.5">
                    {anomalySeverity ?? '—'}
                  </p>
                </div>
              </div>
            ) : (
              <div className="bg-card/80 rounded-xl p-4 border border-border/60">
                <p className="text-xs text-muted-foreground">Exact name</p>
                <p className="text-lg font-bold text-foreground mt-1">No real-time failure</p>
              </div>
            )}

            <div className="bg-blue-50/80 border border-blue-200 rounded-xl p-3">
              <p className="text-xs font-medium text-blue-700">Real-time monitoring active</p>
              <p className="text-xs text-blue-600 mt-1">Immediate detection of critical anomalies</p>
            </div>
          </div>
        </div>
      </div>

      {/* Failure Trend Chart */}
      <div className="bg-gradient-to-br from-red-500/10 via-card to-orange-500/10 border border-border/60 rounded-2xl p-6 shadow-sm">
        <div className="flex items-center gap-2 mb-4">
          <div className="p-2 bg-red-100 rounded-lg">
            <BarChart3 size={18} className="text-red-600" />
          </div>
          <h3 className="text-lg font-bold text-foreground">Machine failures (7 days)</h3>
        </div>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={failureTrendData}>
            <defs>
              <linearGradient id="failureGradient" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#ef4444" />
                <stop offset="50%" stopColor="#f97316" />
                <stop offset="100%" stopColor="#f59e0b" />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
            <XAxis dataKey="day" stroke="var(--muted-foreground)" />
            <YAxis stroke="var(--muted-foreground)" allowDecimals={false} />
            <Tooltip
              contentStyle={{
                backgroundColor: 'var(--card)',
                border: '1px solid var(--border)',
                borderRadius: '8px',
              }}
            />
            <Line
              type="monotone"
              dataKey="count"
              stroke="url(#failureGradient)"
              strokeWidth={3}
              dot={{ r: 5, fill: '#ef4444', strokeWidth: 2, stroke: '#fff' }}
              name="Failures"
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}