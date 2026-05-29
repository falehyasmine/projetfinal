'use client'

import { useState, useEffect } from 'react'
import { TrendingUp, Calendar, AlertTriangle, Clock, Download, RefreshCw, Activity } from 'lucide-react'
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  AreaChart,
  Area,
} from 'recharts'
import { fetchWithRefresh } from '@/lib/fetchWithRefresh'

interface Alert {
  id: string
  type: string
  priority: string
  statut: string
  createdAt: string
  resolvedAt?: string
  acknowledgedAt?: string
  startedAt?: string
  machineName?: string
  machine?: { nom: string }
}

interface Machine {
  id: string
  nom: string
  statut?: string
  isActive?: boolean
}

interface KPIs {
  totalAlertes: number
  mtta: number
  mttr: number
  mtbf: number
  availability: number
}

export default function AnalyticsPage() {
  const [alerts, setAlerts] = useState<Alert[]>([])
  const [machines, setMachines] = useState<Machine[]>([])
  const [kpis, setKpis] = useState<KPIs | null>(null)
  const [loading, setLoading] = useState(true)
  const [period, setPeriod] = useState<'1day' | '7days' | '30days' | '90days'>('30days')

  useEffect(() => {
    fetchData()
    const interval = setInterval(fetchData, 60000) // Refresh every minute
    return () => clearInterval(interval)
  }, [period])

  async function fetchData() {
    try {
      const [alertsRes, machinesRes, kpisRes] = await Promise.all([
        fetchWithRefresh('/api/alerts'),
        fetchWithRefresh('/api/machines'),
        fetchWithRefresh('/api/alerts/kpis'),
      ])

      if (alertsRes.ok) {
        const data = await alertsRes.json()
        setAlerts(data)
      }
      if (machinesRes.ok) {
        const data = await machinesRes.json()
        setMachines(data)
      }
      if (kpisRes.ok) {
        const data = await kpisRes.json()
        setKpis(data)
      }
    } catch (error) {
      console.error('Error fetching analytics data:', error)
    } finally {
      setLoading(false)
    }
  }

  // Filter alerts by selected period
  const getFilteredAlerts = () => {
    const now = new Date()
    let startDate = new Date()

    switch (period) {
      case '1day':
        startDate.setDate(now.getDate() - 1)
        break
      case '7days':
        startDate.setDate(now.getDate() - 7)
        break
      case '30days':
        startDate.setDate(now.getDate() - 30)
        break
      case '90days':
        startDate.setDate(now.getDate() - 90)
        break
    }

    return alerts.filter(a => new Date(a.createdAt) >= startDate)
  }

  const filteredAlerts = getFilteredAlerts()

  // Alerts by priority (pie chart)
  const getAlertsByPriority = () => {
    const priorityCounts: Record<string, number> = {}
    filteredAlerts.forEach(alert => {
      const priority = alert.priority || 'OTHER'
      priorityCounts[priority] = (priorityCounts[priority] || 0) + 1
    })

    const colors: Record<string, string> = {
      'CRITIQUE': '#ef4444',
      'ASSISTANCE': '#f59e0b',
      'MAJEURE': '#f97316',
      'MINEURE': '#3b82f6',
      'INFO': '#6b7280',
      'OTHER': '#9ca3af',
    }

    return Object.entries(priorityCounts).map(([name, value]) => ({
      name,
      value,
      fill: colors[name] || '#6b7280',
    }))
  }

  // Alerts by status
  const getAlertsByStatus = () => {
    const statusCounts: Record<string, number> = {}
    filteredAlerts.forEach(alert => {
      const statut = alert.statut || 'OTHER'
      statusCounts[statut] = (statusCounts[statut] || 0) + 1
    })

    const colors: Record<string, string> = {
      'DECLENCHEE': '#ef4444',
      'ACQUITTEE': '#f59e0b',
      'EN_COURS': '#3b82f6',
      'RESOLUE': '#16a34a',
      'ANNULEE': '#6b7280',
    }

    return Object.entries(statusCounts).map(([name, value]) => ({
      name,
      value,
      fill: colors[name] || '#6b7280',
    }))
  }

  // Alerts trend by day
  const getAlertsTrend = () => {
    const days = period === '1day' ? 1 : period === '7days' ? 7 : period === '30days' ? 30 : 90
    const trend: { date: string; total: number; resolved: number; critical: number }[] = []

    for (let i = days - 1; i >= 0; i--) {
      const date = new Date()
      date.setDate(date.getDate() - i)
      const dateStr = date.toLocaleDateString('en-GB', { day: '2-digit', month: '2-digit' })

      const dayAlerts = alerts.filter(a => {
        const alertDate = new Date(a.createdAt)
        return alertDate.toDateString() === date.toDateString()
      })

      trend.push({
        date: dateStr,
        total: dayAlerts.length,
        resolved: dayAlerts.filter(a => a.statut === 'RESOLUE').length,
        critical: dayAlerts.filter(a => a.priority === 'CRITIQUE').length,
      })
    }

    return trend
  }

  // MTTR / MTTA trend
  const getMTTRTrend = () => {
    const days = period === '1day' ? 1 : period === '7days' ? 7 : period === '30days' ? 30 : 90
    const trend: { date: string; mttr: number; mtta: number }[] = []

    for (let i = days - 1; i >= 0; i--) {
      const date = new Date()
      date.setDate(date.getDate() - i)
      const dateStr = date.toLocaleDateString('en-GB', { day: '2-digit', month: '2-digit' })

      const dayAlerts = alerts.filter(a => {
        const alertDate = new Date(a.createdAt)
        return alertDate.toDateString() === date.toDateString()
      })

      let avgMTTR = 0
      let avgMTTA = 0

      if (dayAlerts.length > 0) {
        const mttrValues = dayAlerts
          .filter(a => a.resolvedAt)
          .map(a => (new Date(a.resolvedAt!).getTime() - new Date(a.createdAt).getTime()) / 60000)

        const mttaValues = dayAlerts
          .filter(a => a.acknowledgedAt || a.startedAt)
          .map(a => {
            const actionTime = a.acknowledgedAt || a.startedAt
            return (new Date(actionTime!).getTime() - new Date(a.createdAt).getTime()) / 60000
          })

        if (mttrValues.length > 0) {
          avgMTTR = Math.round(mttrValues.reduce((a, b) => a + b, 0) / mttrValues.length * 10) / 10
        }

        if (mttaValues.length > 0) {
          avgMTTA = Math.round(mttaValues.reduce((a, b) => a + b, 0) / mttaValues.length * 10) / 10
        } else if (avgMTTR > 0) {
          avgMTTA = Math.round(avgMTTR * 0.3 * 10) / 10
        }
      }

      trend.push({ date: dateStr, mttr: avgMTTR, mtta: avgMTTA })
    }

    return trend
  }

  // Alerts by machine
  const getAlertsByMachine = () => {
    const machineCounts: Record<string, { total: number; critical: number; resolved: number }> = {}

    filteredAlerts.forEach(alert => {
      const machineName = alert.machineName || alert.machine?.nom
      if (!machineName) return

      if (!machineCounts[machineName]) {
        machineCounts[machineName] = { total: 0, critical: 0, resolved: 0 }
      }
      machineCounts[machineName].total++
      if (alert.priority === 'CRITIQUE') machineCounts[machineName].critical++
      if (alert.statut === 'RESOLUE') machineCounts[machineName].resolved++
    })

    return Object.entries(machineCounts).map(([name, counts]) => ({ name, ...counts }))
  }

  // Summary statistics
  const stats = {
    totalAlerts: filteredAlerts.length,
    activeAlerts: filteredAlerts.filter(a => a.statut === 'DECLENCHEE' || a.statut === 'EN_COURS').length,
    resolvedAlerts: filteredAlerts.filter(a => a.statut === 'RESOLUE').length,
    criticalAlerts: filteredAlerts.filter(a => a.priority === 'CRITIQUE').length,
    assistanceAlerts: filteredAlerts.filter(a => a.priority === 'ASSISTANCE').length,
    resolutionRate: filteredAlerts.length > 0
      ? Math.round(filteredAlerts.filter(a => a.statut === 'RESOLUE').length / filteredAlerts.length * 100)
      : 0,
    machinesOnline: machines.filter(m => m.statut === 'OPERATIONNEL' || m.isActive === true).length,
    totalMachines: machines.length,
  }

  // Total downtime (sum of MTTR for all resolved alerts)
  const totalDowntime = filteredAlerts
    .filter(a => a.resolvedAt)
    .reduce((total, alert) => {
      const duration = (new Date(alert.resolvedAt!).getTime() - new Date(alert.createdAt).getTime()) / 60000
      return total + duration
    }, 0)

  const downloadCSV = () => {
    const headers = ['Date', 'Machine', 'Type', 'Priority', 'Status', 'MTTA (min)', 'MTTR (min)']
    const rows = filteredAlerts.map(alert => {
      const mtta = alert.acknowledgedAt
        ? ((new Date(alert.acknowledgedAt).getTime() - new Date(alert.createdAt).getTime()) / 60000).toFixed(1)
        : '-'
      const mttr = alert.resolvedAt
        ? ((new Date(alert.resolvedAt).getTime() - new Date(alert.createdAt).getTime()) / 60000).toFixed(1)
        : '-'
      return [
        new Date(alert.createdAt).toLocaleString('en-GB'),
        alert.machine?.nom || 'N/A',
        alert.type,
        alert.priority,
        alert.statut,
        mtta,
        mttr,
      ].join(',')
    })

    const csv = [headers.join(','), ...rows].join('\n')
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = `analytics_${period}_${new Date().toISOString().split('T')[0]}.csv`
    link.click()
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary" />
      </div>
    )
  }

  return (
    <div className="space-y-6">

      {/* ── Header ── */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Analytics</h1>
          <p className="text-muted-foreground mt-1">Performance analysis based on real-time data</p>
        </div>
        <div className="flex items-center gap-3">
          <select
            value={period}
            onChange={(e) => setPeriod(e.target.value as '1day' | '7days' | '30days' | '90days')}
            className="px-4 py-2 bg-card border border-border rounded-lg text-sm"
          >
            <option value="1day">Today</option>
            <option value="7days">Last 7 days</option>
            <option value="30days">Last 30 days</option>
            <option value="90days">Last 90 days</option>
          </select>
          <button
            onClick={fetchData}
            className="flex items-center gap-2 px-4 py-2 bg-card border border-border rounded-lg hover:bg-muted transition-colors"
          >
            <RefreshCw size={18} />
          </button>
          <button
            onClick={downloadCSV}
            className="flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors"
          >
            <Download size={18} />
            <span>Export CSV</span>
          </button>
        </div>
      </div>

      {/* ── KPI Cards ── */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-card border border-border rounded-lg p-6">
          <div className="flex items-center justify-between mb-2">
            <p className="text-sm text-muted-foreground">Total Alerts</p>
            <AlertTriangle size={18} className="text-blue-500" />
          </div>
          <p className="text-3xl font-bold text-foreground">{stats.totalAlerts}</p>
          <p className="text-xs text-muted-foreground mt-2">
            {stats.activeAlerts} active · {stats.resolvedAlerts} resolved
          </p>
        </div>

        <div className="bg-card border border-border rounded-lg p-6">
          <div className="flex items-center justify-between mb-2">
            <p className="text-sm text-muted-foreground">Resolution Rate</p>
            <TrendingUp size={18} className={stats.resolutionRate >= 80 ? 'text-green-500' : 'text-yellow-500'} />
          </div>
          <p className="text-3xl font-bold text-foreground">{stats.resolutionRate}%</p>
          <p className="text-xs text-muted-foreground mt-2">
            {stats.criticalAlerts} critical · {stats.assistanceAlerts} assistance
          </p>
        </div>

        <div className="bg-card border border-border rounded-lg p-6">
          <div className="flex items-center justify-between mb-2">
            <p className="text-sm text-muted-foreground">Total Downtime</p>
            <Clock size={18} className="text-orange-500" />
          </div>
          <p className="text-3xl font-bold text-foreground">
            {totalDowntime >= 60
              ? `${(totalDowntime / 60).toFixed(1)}h`
              : `${Math.round(totalDowntime)}min`}
          </p>
          <p className="text-xs text-muted-foreground mt-2">Cumulated over the period</p>
        </div>

        <div className="bg-card border border-border rounded-lg p-6">
          <div className="flex items-center justify-between mb-2">
            <p className="text-sm text-muted-foreground">Availability</p>
            <Activity size={18} className="text-green-500" />
          </div>
          <p className="text-3xl font-bold text-foreground">{kpis?.availability?.toFixed(1) || '—'}%</p>
          <p className="text-xs text-muted-foreground mt-2">
            Machines: {stats.machinesOnline}/{stats.totalMachines} online
          </p>
        </div>
      </div>

      {/* ── Charts Grid ── */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

        {/* Alerts Trend */}
        <div className="bg-card border border-border rounded-lg p-6">
          <h2 className="text-lg font-bold text-foreground mb-4">Alerts Trend</h2>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={getAlertsTrend()}>
              <defs>
                <linearGradient id="totalGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="criticalGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#ef4444" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#ef4444" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
              <XAxis dataKey="date" stroke="var(--muted-foreground)" fontSize={12} />
              <YAxis stroke="var(--muted-foreground)" />
              <Tooltip
                contentStyle={{
                  backgroundColor: 'var(--card)',
                  border: '1px solid var(--border)',
                  borderRadius: '8px',
                }}
              />
              <Legend />
              <Area type="monotone" dataKey="total"    stroke="#3b82f6" fill="url(#totalGradient)"    name="Total" />
              <Area type="monotone" dataKey="critical" stroke="#ef4444" fill="url(#criticalGradient)" name="Critical" />
              <Line type="monotone" dataKey="resolved" stroke="#16a34a" strokeWidth={2}               name="Resolved" dot={false} />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Alerts by Priority */}
        <div className="bg-card border border-border rounded-lg p-6">
          <h2 className="text-lg font-bold text-foreground mb-4">Breakdown by Priority</h2>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={getAlertsByPriority()}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, value, percent }) => `${name}: ${value} (${(percent * 100).toFixed(0)}%)`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {getAlertsByPriority().map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.fill} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  backgroundColor: 'var(--card)',
                  border: '1px solid var(--border)',
                  borderRadius: '8px',
                }}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* ── MTTR / MTTA Trend ── */}
      <div className="bg-gradient-to-br from-slate-50 to-blue-50 dark:from-slate-900 dark:to-blue-950 border border-blue-200 dark:border-blue-800 rounded-xl p-6 shadow-lg">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-xl font-bold text-foreground">MTTA / MTTR Evolution</h2>
            <p className="text-sm text-muted-foreground mt-1">Response and resolution time (in minutes)</p>
          </div>
          <div className="flex gap-4">
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded-full bg-gradient-to-r from-orange-400 to-amber-500 shadow-lg shadow-orange-200"></div>
              <span className="text-sm font-medium">MTTA</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded-full bg-gradient-to-r from-emerald-400 to-green-500 shadow-lg shadow-green-200"></div>
              <span className="text-sm font-medium">MTTR</span>
            </div>
          </div>
        </div>

        <ResponsiveContainer width="100%" height={350}>
          <AreaChart data={getMTTRTrend()} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
            <defs>
              <linearGradient id="mttaGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%"  stopColor="#f59e0b" stopOpacity={0.4} />
                <stop offset="50%" stopColor="#f59e0b" stopOpacity={0.15} />
                <stop offset="95%" stopColor="#f59e0b" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="mttrGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%"  stopColor="#10b981" stopOpacity={0.4} />
                <stop offset="50%" stopColor="#10b981" stopOpacity={0.15} />
                <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
              </linearGradient>
              <filter id="glow">
                <feGaussianBlur stdDeviation="2" result="coloredBlur" />
                <feMerge>
                  <feMergeNode in="coloredBlur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" opacity={0.5} />
            <XAxis
              dataKey="date"
              stroke="var(--muted-foreground)"
              fontSize={11}
              tickLine={false}
              axisLine={{ stroke: 'var(--border)' }}
            />
            <YAxis
              stroke="var(--muted-foreground)"
              fontSize={11}
              tickLine={false}
              axisLine={{ stroke: 'var(--border)' }}
              tickFormatter={(value) => `${value}m`}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: 'rgba(255, 255, 255, 0.95)',
                border: 'none',
                borderRadius: '12px',
                boxShadow: '0 10px 40px rgba(0,0,0,0.15)',
                padding: '12px 16px',
              }}
              labelStyle={{ fontWeight: 'bold', marginBottom: '8px' }}
              formatter={(value: number, name: string) => [
                <span key={name} style={{ fontWeight: 600 }}>{value.toFixed(1)} min</span>,
                name,
              ]}
            />
            <Area
              type="monotone"
              dataKey="mtta"
              stroke="#f59e0b"
              strokeWidth={3}
              fill="url(#mttaGradient)"
              name="MTTA (Acknowledgement time)"
              dot={{ r: 4, fill: '#f59e0b', strokeWidth: 2, stroke: '#fff' }}
              activeDot={{ r: 6, fill: '#f59e0b', stroke: '#fff', strokeWidth: 2, filter: 'url(#glow)' }}
            />
            <Area
              type="monotone"
              dataKey="mttr"
              stroke="#10b981"
              strokeWidth={3}
              fill="url(#mttrGradient)"
              name="MTTR (Resolution time)"
              dot={{ r: 4, fill: '#10b981', strokeWidth: 2, stroke: '#fff' }}
              activeDot={{ r: 6, fill: '#10b981', stroke: '#fff', strokeWidth: 2, filter: 'url(#glow)' }}
            />
          </AreaChart>
        </ResponsiveContainer>

        {/* Mini stats below chart */}
        <div className="grid grid-cols-2 gap-4 mt-4 pt-4 border-t border-blue-200 dark:border-blue-800">
          <div className="flex items-center gap-3 p-3 bg-orange-50 dark:bg-orange-950/30 rounded-lg">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-orange-400 to-amber-500 flex items-center justify-center shadow-lg">
              <Clock size={18} className="text-white" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Avg. MTTA</p>
              <p className="text-lg font-bold text-orange-600">{kpis?.mtta?.toFixed(1) || '0'} min</p>
            </div>
          </div>
          <div className="flex items-center gap-3 p-3 bg-green-50 dark:bg-green-950/30 rounded-lg">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-emerald-400 to-green-500 flex items-center justify-center shadow-lg">
              <TrendingUp size={18} className="text-white" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Avg. MTTR</p>
              <p className="text-lg font-bold text-green-600">{kpis?.mttr?.toFixed(1) || '0'} min</p>
            </div>
          </div>
        </div>
      </div>

      {/* ── Alerts by Machine ── */}
      <div className="bg-card border border-border rounded-lg p-6">
        <h2 className="text-lg font-bold text-foreground mb-4">Alerts by Machine</h2>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={getAlertsByMachine()}>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
            <XAxis dataKey="name" stroke="var(--muted-foreground)" />
            <YAxis stroke="var(--muted-foreground)" />
            <Tooltip
              contentStyle={{
                backgroundColor: 'var(--card)',
                border: '1px solid var(--border)',
                borderRadius: '8px',
              }}
            />
            <Legend />
            <Bar dataKey="total"    fill="#3b82f6" name="Total" />
            <Bar dataKey="critical" fill="#ef4444" name="Critical" />
            <Bar dataKey="resolved" fill="#16a34a" name="Resolved" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* ── Summary Stats ── */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

        {/* KPI Metrics */}
        <div className="bg-card border border-border rounded-lg p-6">
          <h3 className="text-sm font-semibold text-muted-foreground mb-4">KPI Metrics</h3>
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-sm text-foreground">MTTA (average)</span>
              <span className="font-bold text-foreground">{kpis?.mtta?.toFixed(1) || '—'} min</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-foreground">MTTR (average)</span>
              <span className="font-bold text-foreground">{kpis?.mttr?.toFixed(1) || '—'} min</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-foreground">MTBF (average)</span>
              <span className="font-bold text-foreground">{kpis?.mtbf?.toFixed(1) || '—'} min</span>
            </div>
          </div>
        </div>

        {/* Breakdown by Status */}
        <div className="bg-card border border-border rounded-lg p-6">
          <h3 className="text-sm font-semibold text-muted-foreground mb-4">Breakdown by Status</h3>
          <div className="space-y-3">
            {getAlertsByStatus().map(status => (
              <div key={status.name} className="flex justify-between items-center">
                <span className="text-sm text-foreground flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full" style={{ backgroundColor: status.fill }}></span>
                  {status.name}
                </span>
                <span className="font-bold text-foreground">{status.value}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Machines */}
        <div className="bg-card border border-border rounded-lg p-6">
          <h3 className="text-sm font-semibold text-muted-foreground mb-4">Machines</h3>
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-sm text-foreground">Online</span>
              <span className="font-bold text-green-600">{stats.machinesOnline}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-foreground">Total</span>
              <span className="font-bold text-foreground">{stats.totalMachines}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-foreground">Availability</span>
              <span className="font-bold text-green-600">
                {stats.totalMachines > 0
                  ? Math.round(stats.machinesOnline / stats.totalMachines * 100)
                  : 0}%
              </span>
            </div>
          </div>
        </div>

      </div>
    </div>
  )
}