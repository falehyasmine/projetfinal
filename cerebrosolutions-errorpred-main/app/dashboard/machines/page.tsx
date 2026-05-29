'use client'

import { CheckCircle, AlertTriangle, AlertCircle, Settings, Zap, Gauge, Thermometer, Search, History, Clock, Users, BarChart3, Wrench, ChevronDown, ChevronUp } from 'lucide-react'
import { useState, useEffect, useMemo } from 'react'
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts'
import { useAuth } from '@/hooks/useAuth'

interface Machine {
  id: string
  nom: string
  ligneProduction: string
  dernierEtat?: string
  isActive: boolean
}

interface SensorData {
  machineId: string
  machineName: string
  airTempK: number
  machineTempK: number
  motorRPM: number
  toolWear: number
  torqueNm: number
  createdAt: string
}

interface MachineAlert {
  id: string
  machineName: string
  priority: string
  statut: string
  failureCode?: string
  failureDescription?: string
  createdAt: string
  resolvedAt?: string
  technicienNom?: string
  resolutionTime?: number
}

const temperatureData = [
  { time: '00:00', M001: 40, M002: 65, M003: 34, M004: 85 },
  { time: '04:00', M001: 42, M002: 67, M003: 36, M004: 87 },
  { time: '08:00', M001: 44, M002: 69, M003: 38, M004: 89 },
  { time: '12:00', M001: 42, M002: 70, M003: 35, M004: 91 },
  { time: '16:00', M001: 40, M002: 68, M003: 33, M004: 88 },
  { time: '20:00', M001: 41, M002: 66, M003: 35, M004: 86 },
  { time: '24:00', M001: 42, M002: 65, M003: 36, M004: 85 },
]

export default function MachinesPage() {
  const { can } = useAuth()

  const [searchTerm, setSearchTerm] = useState('')
  const [machines, setMachines] = useState<Machine[]>([])
  const [selectedMachine, setSelectedMachine] = useState<Machine | null>(null)
  const [sensorData, setSensorData] = useState<Record<string, SensorData>>({})
  const [loading, setLoading] = useState(true)

  const [machineAlerts, setMachineAlerts] = useState<MachineAlert[]>([])
  const [loadingHistory, setLoadingHistory] = useState(false)
  const [historyView, setHistoryView] = useState<'failures' | 'resolution' | 'technicians' | 'frequency'>('failures')

  const fallbackMachine: Machine = {
    id: 'default',
    nom: 'MACHINE-DEFAULT',
    ligneProduction: 'Line not connected',
    dernierEtat: 'UNKNOWN',
    isActive: true,
  }

  useEffect(() => {
    fetchMachines()
    fetchSensors()

    const interval = setInterval(() => {
      fetchSensors()
    }, 5000)

    return () => clearInterval(interval)
  }, [])

  useEffect(() => {
    if (selectedMachine && can('canVoirHistoriqueMachine')) {
      fetchMachineHistory(selectedMachine.id, selectedMachine.nom)
    }
  }, [selectedMachine])

  function normalizeMachineName(name: string): string {
    return name
      .toLowerCase()
      .replace(/[_\s-]/g, '')
      .replace(/^machine0*/, 'm')
      .replace(/(\D)0+(\d)/g, '$1$2')
  }

  async function fetchMachineHistory(machineId: string, machineName: string) {
    setLoadingHistory(true)
    try {
      const response = await fetch('/api/alerts', { credentials: 'include' })
      if (response.ok) {
        const allAlerts = await response.json()

        const normalizedSearchName = normalizeMachineName(machineName)
        const normalizedSearchId = normalizeMachineName(machineId)

        const machineHistory = allAlerts
          .filter((a: any) => {
            const alertMachineId = a.machineId || a.machine?.id || ''
            const alertMachineName = a.machineName || a.machine?.nom || ''

            const normalizedAlertId = normalizeMachineName(alertMachineId)
            const normalizedAlertName = normalizeMachineName(alertMachineName)

            if (alertMachineId === machineId) return true
            if (normalizedAlertId === normalizedSearchId) return true
            if (normalizedAlertId === normalizedSearchName) return true
            if (normalizedAlertName === normalizedSearchName) return true
            if (normalizedAlertName === normalizedSearchId) return true

            return false
          })
          .map((a: any) => {
            const createdAt = new Date(a.createdAt)
            const resolvedAt = a.resolvedAt ? new Date(a.resolvedAt) : null
            const resolutionTime = resolvedAt
              ? Math.round((resolvedAt.getTime() - createdAt.getTime()) / 60000)
              : null

            return {
              id: a.id,
              machineName: a.machineName || a.machine?.nom,
              priority: a.priority,
              statut: a.statut,
              failureCode: a.failureCode || a.codeFailure?.code || a.failureCodeId,
              failureDescription: a.failureDescription || a.codeFailure?.description || a.description,
              createdAt: a.createdAt,
              resolvedAt: a.resolvedAt,
              technicienNom: a.technicienNom || (a.technicien ? `${a.technicien.prenom} ${a.technicien.nom}` : null),
              resolutionTime
            }
          })

        setMachineAlerts(machineHistory)
      }
    } catch (error) {
      console.error('Error fetching machine history:', error)
    } finally {
      setLoadingHistory(false)
    }
  }

  const historyStats = useMemo(() => {
    if (machineAlerts.length === 0) {
      return {
        totalFailures: 0,
        resolvedFailures: 0,
        avgResolutionTime: 0,
        uniqueTechnicians: [],
        failureFrequency: 0,
        topFailureCodes: []
      }
    }

    const resolvedAlerts = machineAlerts.filter(a => a.statut === 'RESOLUE' && a.resolutionTime)
    const totalResolutionTime = resolvedAlerts.reduce((sum, a) => sum + (a.resolutionTime || 0), 0)
    const avgResolutionTime = resolvedAlerts.length > 0 ? totalResolutionTime / resolvedAlerts.length : 0

    const technicians = [...new Set(machineAlerts.map(a => a.technicienNom).filter(Boolean))]

    const dates = machineAlerts.map(a => new Date(a.createdAt))
    const minDate = new Date(Math.min(...dates.map(d => d.getTime())))
    const maxDate = new Date(Math.max(...dates.map(d => d.getTime())))
    const monthsDiff = Math.max(1, (maxDate.getTime() - minDate.getTime()) / (1000 * 60 * 60 * 24 * 30))
    const failureFrequency = machineAlerts.length / monthsDiff

    const failureCodeCounts: Record<string, number> = {}
    machineAlerts.forEach(a => {
      if (a.failureCode) {
        failureCodeCounts[a.failureCode] = (failureCodeCounts[a.failureCode] || 0) + 1
      }
    })
    const topFailureCodes = Object.entries(failureCodeCounts)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 5)
      .map(([code, count]) => ({ code, count }))

    return {
      totalFailures: machineAlerts.length,
      resolvedFailures: resolvedAlerts.length,
      avgResolutionTime: Math.round(avgResolutionTime),
      uniqueTechnicians: technicians,
      failureFrequency: Math.round(failureFrequency * 10) / 10,
      topFailureCodes
    }
  }, [machineAlerts])

  async function fetchMachines() {
    try {
      const response = await fetch('/api/machines', { credentials: 'include' })
      if (response.ok) {
        const data = await response.json()
        const mappedMachines = data.map((m: any) => ({
          id: m.id,
          nom: m.nom,
          ligneProduction: m.ligne?.nom || 'N/A',
          dernierEtat: m.isActive ? 'OPERATIONAL' : 'DOWN',
          isActive: m.isActive,
        }))
        const activeMachines = mappedMachines.filter((m: Machine) => m.isActive)
        setMachines(activeMachines.length > 0 ? activeMachines : mappedMachines)
        if ((activeMachines.length > 0 || mappedMachines.length > 0) && !selectedMachine) {
          setSelectedMachine(activeMachines[0] || mappedMachines[0])
        }
      }
    } catch (error) {
      console.error('Error fetching machines:', error)
    } finally {
      setLoading(false)
    }
  }

  async function fetchSensors() {
    try {
      const response = await fetch('/api/sensors', { credentials: 'include' })
      if (response.ok) {
        const data = await response.json()
        const grouped: Record<string, SensorData> = {}
        const sensors = Array.isArray(data) ? data : (data.data || [])

        sensors.forEach((sensor: any) => {
          const machineName = sensor.machine?.nom || sensor.machineName || sensor.machineId
          if (!grouped[machineName]) {
            grouped[machineName] = {
              machineId: sensor.machineId,
              machineName: machineName,
              airTempK: sensor.airTempK || 0,
              machineTempK: sensor.machineTempK || 0,
              motorRPM: sensor.motorRPM || 0,
              toolWear: sensor.toolWear || 0,
              torqueNm: sensor.torqueNm || 0,
              createdAt: sensor.createdAt,
            }
          }
        })
        setSensorData(grouped)
      }
    } catch (error) {
      console.error('Error fetching sensors:', error)
    }
  }

  const getStatusIcon = (status?: string) => {
    switch (status) {
      case 'OPERATIONAL':
      case 'OK':
        return <CheckCircle className="w-5 h-5 text-status-ok" />
      case 'WARNING':
      case 'ALERT':
        return <AlertTriangle className="w-5 h-5 text-status-warning" />
      case 'ERROR':
      case 'DOWN':
        return <AlertCircle className="w-5 h-5 text-status-critical" />
      default:
        return <CheckCircle className="w-5 h-5 text-status-ok" />
    }
  }

  const getStatusColor = (status?: string) => {
    switch (status) {
      case 'OPERATIONAL':
      case 'OK':
        return 'border-l-4 border-l-status-ok bg-status-ok/5'
      case 'WARNING':
      case 'ALERT':
        return 'border-l-4 border-l-status-warning bg-status-warning/5'
      case 'ERROR':
      case 'DOWN':
        return 'border-l-4 border-l-status-critical bg-status-critical/5'
      default:
        return 'border-l-4 border-l-status-ok bg-status-ok/5'
    }
  }

  const displayMachines = machines.length > 0 ? machines : [fallbackMachine]
  const activeMachine = selectedMachine ?? displayMachines[0]

  const currentSensor: SensorData =
    sensorData[activeMachine.nom] ?? {
      machineId: activeMachine.nom,
      machineName: activeMachine.nom,
      airTempK: 0,
      machineTempK: 0,
      motorRPM: 0,
      toolWear: 0,
      torqueNm: 0,
      createdAt: new Date().toISOString(),
    }

  const hasRealSensorData = Boolean(sensorData[activeMachine.nom])
  const filtered = displayMachines.filter((m) => m.nom.toLowerCase().includes(searchTerm.toLowerCase()))

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-foreground">Machine Management</h1>
        <p className="text-muted-foreground mt-1">Monitor all factory machines and their real-time sensor data</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Machine List */}
        <div className="lg:col-span-1">
          <div className="bg-card border border-border rounded-lg overflow-hidden">
            <div className="p-4 border-b border-border">
              <div className="relative">
                <Search className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
                <input
                  type="text"
                  placeholder="Search machines..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 bg-muted text-foreground placeholder:text-muted-foreground rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>
            </div>

            <div className="divide-y divide-border max-h-96 overflow-y-auto">
              {filtered.map((machine) => (
                <button
                  key={machine.id}
                  onClick={() => setSelectedMachine(machine)}
                  className={`w-full px-4 py-3 text-left transition-colors ${
                    activeMachine.id === machine.id
                      ? 'bg-primary/10 border-l-4 border-primary'
                      : 'hover:bg-muted'
                  }`}
                >
                  <div className="flex items-start justify-between mb-1">
                    <div className="flex items-center gap-2 flex-1">
                      {getStatusIcon(machine.dernierEtat)}
                      <span className="text-sm font-semibold text-foreground">
                        {machine.nom}
                      </span>
                    </div>
                  </div>
                  <p className="text-xs text-muted-foreground">{machine.ligneProduction}</p>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Machine Details */}
        <div className="lg:col-span-2 space-y-4">
          {/* Header Card */}
          <div className={`bg-card border rounded-lg p-6 ${getStatusColor(activeMachine.dernierEtat)}`}>
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-3">
                {getStatusIcon(activeMachine.dernierEtat)}
                <div>
                  <h2 className="text-2xl font-bold text-foreground">
                    {activeMachine.nom}
                  </h2>
                  <p className="text-sm text-muted-foreground">
                    {activeMachine.ligneProduction}
                  </p>
                  {hasRealSensorData ? (
                    <p className="text-xs text-muted-foreground mt-1">
                      Last update: {new Date(currentSensor.createdAt).toLocaleString()}
                    </p>
                  ) : (
                    <p className="text-xs text-muted-foreground mt-1">Backend not connected yet</p>
                  )}
                </div>
              </div>
              <span className={`text-sm font-semibold px-3 py-1 rounded-full capitalize ${
                activeMachine.dernierEtat === 'OK' || activeMachine.dernierEtat === 'OPERATIONAL'
                  ? 'bg-status-ok/20 text-status-ok'
                  : activeMachine.dernierEtat === 'WARNING' || activeMachine.dernierEtat === 'ALERT'
                    ? 'bg-status-warning/20 text-status-warning'
                    : 'bg-status-critical/20 text-status-critical'
              }`}>
                {activeMachine.dernierEtat || 'UNKNOWN'}
              </span>
            </div>

            {/* Real-time Sensor Data */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              <div className="bg-card rounded-lg p-3 border border-border/50">
                <p className="text-xs text-muted-foreground mb-1 flex items-center gap-1">
                  <Thermometer size={14} className="text-blue-500" /> Air Temp
                </p>
                <p className="text-2xl font-bold text-foreground">{currentSensor.airTempK.toFixed(1)} K</p>
              </div>
              <div className="bg-card rounded-lg p-3 border border-border/50">
                <p className="text-xs text-muted-foreground mb-1 flex items-center gap-1">
                  <Thermometer size={14} className="text-orange-500" /> Machine Temp
                </p>
                <p className="text-2xl font-bold text-foreground">{currentSensor.machineTempK.toFixed(1)} K</p>
              </div>
              <div className="bg-card rounded-lg p-3 border border-border/50">
                <p className="text-xs text-muted-foreground mb-1 flex items-center gap-1">
                  <Gauge size={14} /> Motor RPM
                </p>
                <p className="text-2xl font-bold text-foreground">{currentSensor.motorRPM}</p>
              </div>
              <div className="bg-card rounded-lg p-3 border border-border/50">
                <p className="text-xs text-muted-foreground mb-1">Tool Wear</p>
                <p className="text-2xl font-bold text-foreground">{currentSensor.toolWear} min</p>
              </div>
              <div className="bg-card rounded-lg p-3 border border-border/50">
                <p className="text-xs text-muted-foreground mb-1 flex items-center gap-1">
                  <Zap size={14} /> Torque
                </p>
                <p className="text-2xl font-bold text-foreground">{currentSensor.torqueNm.toFixed(1)} Nm</p>
              </div>
              <div className="bg-card rounded-lg p-3 border border-border/50">
                <p className="text-xs text-muted-foreground mb-1">Machine ID</p>
                <p className="text-lg font-bold text-foreground">{currentSensor.machineId}</p>
              </div>
            </div>
          </div>

          {/* Charts section */}
          <div className="bg-card border border-border rounded-lg p-6">
            <h3 className="text-lg font-bold text-foreground mb-4">Real-time Monitoring</h3>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Current Air Temperature</p>
                <p className="text-3xl font-bold text-blue-500">{currentSensor.airTempK.toFixed(1)} K</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground mb-1">Current Machine Temperature</p>
                <p className="text-3xl font-bold text-orange-500">{currentSensor.machineTempK.toFixed(1)} K</p>
              </div>
            </div>
            <p className="text-xs text-muted-foreground mt-4">
              {hasRealSensorData
                ? `Last updated: ${new Date(currentSensor.createdAt).toLocaleString()}`
                : 'Waiting for sensor data...'}
            </p>
          </div>

          {/* Machine History — visible only if canVoirHistoriqueMachine */}
          {can('canVoirHistoriqueMachine') && (
            <div className="bg-card border border-border rounded-lg overflow-hidden">
              <div className="px-6 py-4 border-b border-border">
                <div className="flex items-center gap-2">
                  <History className="w-5 h-5 text-primary" />
                  <h3 className="text-lg font-bold text-foreground">Machine History</h3>
                  <span className="text-sm text-muted-foreground">({historyStats.totalFailures} failures)</span>
                </div>
              </div>

              <div className="p-6 space-y-6">
                {loadingHistory ? (
                  <div className="flex items-center justify-center py-8">
                    <div className="animate-spin w-6 h-6 border-2 border-primary border-t-transparent rounded-full"></div>
                  </div>
                ) : (
                  <>
                    {/* Stats Cards */}
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      <div className="bg-muted rounded-lg p-4">
                        <div className="flex items-center gap-2 mb-2">
                          <AlertCircle className="w-4 h-4 text-status-critical" />
                          <p className="text-xs text-muted-foreground">Total Failures</p>
                        </div>
                        <p className="text-2xl font-bold text-foreground">{historyStats.totalFailures}</p>
                      </div>
                      <div className="bg-muted rounded-lg p-4">
                        <div className="flex items-center gap-2 mb-2">
                          <Clock className="w-4 h-4 text-blue-500" />
                          <p className="text-xs text-muted-foreground">Avg. Resolution Time</p>
                        </div>
                        <p className="text-2xl font-bold text-foreground">{historyStats.avgResolutionTime} min</p>
                      </div>
                      <div className="bg-muted rounded-lg p-4">
                        <div className="flex items-center gap-2 mb-2">
                          <Users className="w-4 h-4 text-green-500" />
                          <p className="text-xs text-muted-foreground">Technicians Involved</p>
                        </div>
                        <p className="text-2xl font-bold text-foreground">{historyStats.uniqueTechnicians.length}</p>
                      </div>
                      <div className="bg-muted rounded-lg p-4">
                        <div className="flex items-center gap-2 mb-2">
                          <BarChart3 className="w-4 h-4 text-orange-500" />
                          <p className="text-xs text-muted-foreground">Failure Frequency</p>
                        </div>
                        <p className="text-2xl font-bold text-foreground">{historyStats.failureFrequency}/month</p>
                      </div>
                    </div>

                    {/* Tabs */}
                    <div className="border-b border-border">
                      <div className="flex gap-0">
                        {[
                          { key: 'failures',     label: 'Failure List',      icon: AlertCircle },
                          { key: 'resolution',   label: 'Resolution Time',   icon: Clock },
                          { key: 'technicians',  label: 'Technicians',       icon: Users },
                          { key: 'frequency',    label: 'Frequency',         icon: BarChart3 }
                        ].map(tab => (
                          <button
                            key={tab.key}
                            onClick={() => setHistoryView(tab.key as typeof historyView)}
                            className={`flex items-center gap-2 px-4 py-3 text-sm font-medium border-b-2 transition-colors ${
                              historyView === tab.key
                                ? 'border-primary text-primary'
                                : 'border-transparent text-muted-foreground hover:text-foreground'
                            }`}
                          >
                            <tab.icon className="w-4 h-4" />
                            {tab.label}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Tab Content */}
                    <div className="mt-4">

                      {/* ── Failure List ── */}
                      {historyView === 'failures' && (
                        <div className="space-y-4">
                          {historyStats.topFailureCodes.length > 0 && (
                            <div>
                              <h4 className="text-sm font-semibold text-foreground mb-3 flex items-center gap-2">
                                <Wrench className="w-4 h-4" />
                                Most Frequent Failure Types
                              </h4>
                              <div className="flex flex-wrap gap-2">
                                {historyStats.topFailureCodes.map(({ code, count }) => (
                                  <span key={code} className="px-3 py-1.5 bg-status-critical/10 text-status-critical rounded-full text-sm font-medium">
                                    {code}: {count}x
                                  </span>
                                ))}
                              </div>
                            </div>
                          )}
                          {machineAlerts.length === 0 ? (
                            <p className="text-muted-foreground text-sm py-4 text-center">No failures recorded for this machine</p>
                          ) : (
                            <div className="overflow-x-auto">
                              <table className="w-full text-sm">
                                <thead className="bg-muted border-b border-border">
                                  <tr>
                                    <th className="px-4 py-2 text-left font-semibold text-foreground">Date</th>
                                    <th className="px-4 py-2 text-left font-semibold text-foreground">Failure Code</th>
                                    <th className="px-4 py-2 text-center font-semibold text-foreground">Priority</th>
                                    <th className="px-4 py-2 text-center font-semibold text-foreground">Status</th>
                                    <th className="px-4 py-2 text-left font-semibold text-foreground">Technician</th>
                                  </tr>
                                </thead>
                                <tbody className="divide-y divide-border">
                                  {machineAlerts.slice(0, 15).map(alert => (
                                    <tr key={alert.id} className="hover:bg-muted/50 transition-colors">
                                      <td className="px-4 py-2 text-muted-foreground">
                                        {new Date(alert.createdAt).toLocaleDateString('en-GB', { day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' })}
                                      </td>
                                      <td className="px-4 py-2">
                                        {alert.failureCode
                                          ? <span className="font-medium text-foreground">{alert.failureCode}</span>
                                          : <span className="text-muted-foreground">—</span>}
                                      </td>
                                      <td className="px-4 py-2 text-center">
                                        <span className={`px-2 py-0.5 rounded text-xs font-medium ${
                                          alert.priority === 'CRITIQUE'
                                            ? 'bg-status-critical/20 text-status-critical'
                                            : alert.priority === 'HAUTE' || alert.priority === 'ASSISTANCE'
                                              ? 'bg-status-warning/20 text-status-warning'
                                              : 'bg-status-ok/20 text-status-ok'
                                        }`}>
                                          {alert.priority}
                                        </span>
                                      </td>
                                      <td className="px-4 py-2 text-center">
                                        <span className={`px-2 py-0.5 rounded text-xs font-medium ${
                                          alert.statut === 'RESOLUE'
                                            ? 'bg-status-ok/20 text-status-ok'
                                            : alert.statut === 'INTERVENTION' || alert.statut === 'EN_COURS'
                                              ? 'bg-blue-500/20 text-blue-600'
                                              : 'bg-status-warning/20 text-status-warning'
                                        }`}>
                                          {alert.statut}
                                        </span>
                                      </td>
                                      <td className="px-4 py-2 text-muted-foreground">{alert.technicienNom || '—'}</td>
                                    </tr>
                                  ))}
                                </tbody>
                              </table>
                              {machineAlerts.length > 15 && (
                                <p className="text-center text-sm text-muted-foreground py-2">
                                  ... and {machineAlerts.length - 15} more failures
                                </p>
                              )}
                            </div>
                          )}
                        </div>
                      )}

                      {/* ── Resolution Time ── */}
                      {historyView === 'resolution' && (
                        <div className="space-y-4">
                          {machineAlerts.length === 0 ? (
                            <p className="text-muted-foreground text-sm py-4 text-center">No failures recorded for this machine</p>
                          ) : (
                            <div className="overflow-x-auto">
                              <table className="w-full text-sm">
                                <thead className="bg-muted border-b border-border">
                                  <tr>
                                    <th className="px-4 py-2 text-left font-semibold text-foreground">Date</th>
                                    <th className="px-4 py-2 text-left font-semibold text-foreground">Failure Code</th>
                                    <th className="px-4 py-2 text-center font-semibold text-foreground">Resolution Time</th>
                                    <th className="px-4 py-2 text-left font-semibold text-foreground">Performance</th>
                                  </tr>
                                </thead>
                                <tbody className="divide-y divide-border">
                                  {machineAlerts.filter(a => a.resolutionTime).slice(0, 15).map(alert => {
                                    const avgTime = historyStats.avgResolutionTime || 30
                                    const performance = alert.resolutionTime! <= avgTime
                                      ? 'good'
                                      : alert.resolutionTime! <= avgTime * 1.5
                                        ? 'average'
                                        : 'slow'
                                    return (
                                      <tr key={alert.id} className="hover:bg-muted/50 transition-colors">
                                        <td className="px-4 py-2 text-muted-foreground">
                                          {new Date(alert.createdAt).toLocaleDateString('en-GB', { day: '2-digit', month: '2-digit', year: 'numeric' })}
                                        </td>
                                        <td className="px-4 py-2">
                                          {alert.failureCode
                                            ? <span className="font-medium text-foreground">{alert.failureCode}</span>
                                            : <span className="text-muted-foreground">—</span>}
                                        </td>
                                        <td className="px-4 py-2 text-center">
                                          <span className="font-bold text-foreground">{alert.resolutionTime} min</span>
                                        </td>
                                        <td className="px-4 py-2">
                                          <div className="flex items-center gap-2">
                                            <div className="flex-1 h-2 bg-muted rounded-full overflow-hidden max-w-32">
                                              <div
                                                className={`h-full rounded-full ${
                                                  performance === 'good'
                                                    ? 'bg-status-ok'
                                                    : performance === 'average'
                                                      ? 'bg-status-warning'
                                                      : 'bg-status-critical'
                                                }`}
                                                style={{ width: `${Math.min(100, (alert.resolutionTime! / (avgTime * 2)) * 100)}%` }}
                                              />
                                            </div>
                                            <span className={`text-xs font-medium ${
                                              performance === 'good'
                                                ? 'text-status-ok'
                                                : performance === 'average'
                                                  ? 'text-status-warning'
                                                  : 'text-status-critical'
                                            }`}>
                                              {performance === 'good' ? 'Fast' : performance === 'average' ? 'Average' : 'Slow'}
                                            </span>
                                          </div>
                                        </td>
                                      </tr>
                                    )
                                  })}
                                </tbody>
                              </table>
                              {machineAlerts.filter(a => a.resolutionTime).length === 0 && (
                                <p className="text-center text-sm text-muted-foreground py-4">
                                  No failures with recorded resolution time
                                </p>
                              )}
                            </div>
                          )}
                        </div>
                      )}

                      {/* ── Technicians ── */}
                      {historyView === 'technicians' && (
                        <div className="space-y-4">
                          {historyStats.uniqueTechnicians.length === 0 ? (
                            <p className="text-muted-foreground text-sm py-4 text-center">No technician has intervened on this machine yet</p>
                          ) : (
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                              {historyStats.uniqueTechnicians.map(tech => {
                                if (!tech) return null
                                const interventions = machineAlerts.filter(a => a.technicienNom === tech)
                                const resolvedCount = interventions.filter(a => a.statut === 'RESOLUE').length
                                const avgResTime = interventions
                                  .filter(a => a.resolutionTime)
                                  .reduce((sum, a) => sum + (a.resolutionTime || 0), 0) /
                                  (interventions.filter(a => a.resolutionTime).length || 1)
                                const initials = tech.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2)
                                return (
                                  <div key={tech} className="bg-muted rounded-lg p-4 flex items-start gap-4">
                                    <div className="w-12 h-12 rounded-full bg-primary/20 text-primary flex items-center justify-center font-bold text-lg">
                                      {initials}
                                    </div>
                                    <div className="flex-1">
                                      <p className="font-semibold text-foreground">{tech}</p>
                                      <div className="mt-2 space-y-1 text-sm">
                                        <div className="flex justify-between">
                                          <span className="text-muted-foreground">Interventions:</span>
                                          <span className="font-medium text-foreground">{interventions.length}</span>
                                        </div>
                                        <div className="flex justify-between">
                                          <span className="text-muted-foreground">Resolved:</span>
                                          <span className="font-medium text-status-ok">{resolvedCount}</span>
                                        </div>
                                        <div className="flex justify-between">
                                          <span className="text-muted-foreground">Avg. time:</span>
                                          <span className="font-medium text-foreground">{Math.round(avgResTime)} min</span>
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                )
                              })}
                            </div>
                          )}
                        </div>
                      )}

                      {/* ── Frequency ── */}
                      {historyView === 'frequency' && (
                        <div className="space-y-6">
                          <div className="bg-muted rounded-lg p-4">
                            <div className="flex items-center justify-between mb-3">
                              <span className="text-sm font-medium text-foreground">Average Frequency</span>
                              <span className="text-2xl font-bold text-foreground">{historyStats.failureFrequency} failures/month</span>
                            </div>
                            <div className="h-3 bg-card rounded-full overflow-hidden">
                              <div
                                className={`h-full rounded-full ${
                                  historyStats.failureFrequency <= 2
                                    ? 'bg-status-ok'
                                    : historyStats.failureFrequency <= 5
                                      ? 'bg-status-warning'
                                      : 'bg-status-critical'
                                }`}
                                style={{ width: `${Math.min(100, historyStats.failureFrequency * 10)}%` }}
                              />
                            </div>
                            <p className="text-xs text-muted-foreground mt-2">
                              {historyStats.failureFrequency <= 2
                                ? 'Good condition — Low failure frequency'
                                : historyStats.failureFrequency <= 5
                                  ? 'Attention — Moderate frequency'
                                  : 'Critical — High failure frequency'}
                            </p>
                          </div>

                          {historyStats.topFailureCodes.length > 0 && (
                            <div>
                              <h4 className="text-sm font-semibold text-foreground mb-4">Frequency by Failure Type</h4>
                              <div className="space-y-3">
                                {historyStats.topFailureCodes.map(({ code, count }) => {
                                  const maxCount = Math.max(...historyStats.topFailureCodes.map(f => f.count))
                                  const percentage = (count / maxCount) * 100
                                  return (
                                    <div key={code}>
                                      <div className="flex items-center justify-between mb-1">
                                        <span className="text-sm font-medium text-foreground">{code}</span>
                                        <span className="text-sm text-muted-foreground">{count} occurrences</span>
                                      </div>
                                      <div className="h-2 bg-muted rounded-full overflow-hidden">
                                        <div className="h-full bg-primary rounded-full transition-all" style={{ width: `${percentage}%` }} />
                                      </div>
                                    </div>
                                  )
                                })}
                              </div>
                            </div>
                          )}

                          {historyStats.topFailureCodes.length === 0 && (
                            <p className="text-muted-foreground text-sm py-4 text-center">No frequency data available</p>
                          )}
                        </div>
                      )}

                    </div>
                  </>
                )}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* All Machines Summary */}
      <div className="bg-card border border-border rounded-lg overflow-hidden">
        <div className="px-6 py-4 border-b border-border">
          <h2 className="text-lg font-bold text-foreground">All Machines Overview</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-muted border-b border-border">
              <tr>
                <th className="px-6 py-3 text-left font-semibold text-foreground">Machine Name</th>
                <th className="px-6 py-3 text-left font-semibold text-foreground">Production Line</th>
                <th className="px-6 py-3 text-center font-semibold text-foreground">Status</th>
                <th className="px-6 py-3 text-center font-semibold text-foreground">Sensor Data</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {displayMachines.map((machine) => {
                const sensor = sensorData[machine.nom]
                return (
                  <tr key={machine.id} className="hover:bg-muted transition-colors">
                    <td className="px-6 py-3 font-medium text-foreground">{machine.nom}</td>
                    <td className="px-6 py-3 text-muted-foreground">{machine.ligneProduction}</td>
                    <td className="px-6 py-3">
                      <div className="flex items-center justify-center gap-2">
                        {getStatusIcon(machine.dernierEtat)}
                        <span className="capitalize text-muted-foreground">{machine.dernierEtat || 'UNKNOWN'}</span>
                      </div>
                    </td>
                    <td className="px-6 py-3 text-center">
                      {sensor ? (
                        <span className="text-status-ok font-semibold">✓ Active</span>
                      ) : (
                        <span className="text-muted-foreground">— Waiting data</span>
                      )}
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}