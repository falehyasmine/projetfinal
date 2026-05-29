'use client'

import { AlertCircle, CheckCircle, AlertTriangle, Thermometer, Gauge, Zap } from 'lucide-react'
import { useEffect, useState } from 'react'

interface Machine {
  id: string
  name: string
  status: 'operational' | 'warning' | 'error'
  temperature: number
  uptime: string
  efficiency: number
}

interface SensorData {
  avgAirTempK: number
  avgMachineTempK: number
  avgMotorRPM: number
  avgToolWear: number
  avgTorqueNm: number
}

interface KPIs {
  mtta: string
  mttr: string
  mtbf: string
  availability: string
}

const defaultMachines: Machine[] = [
  { id: 'M001', name: 'Assembly Line A', status: 'operational', temperature: 42, uptime: '99.8%', efficiency: 98 },
  { id: 'M002', name: 'Assembly Line B', status: 'warning', temperature: 68, uptime: '97.2%', efficiency: 94 },
  { id: 'M003', name: 'Packaging Unit 1', status: 'operational', temperature: 35, uptime: '99.5%', efficiency: 97 },
  { id: 'M004', name: 'Quality Control', status: 'error', temperature: 89, uptime: '85.3%', efficiency: 72 },
  { id: 'M005', name: 'Testing Station', status: 'operational', temperature: 38, uptime: '99.9%', efficiency: 99 },
  { id: 'M006', name: 'Warehouse Conveyor', status: 'operational', temperature: 45, uptime: '99.1%', efficiency: 96 },
]

// API proxy routes are used; no direct API URL needed

export function MachineGrid() {
  const [sensorStats, setSensorStats] = useState<SensorData | null>(null)
  const [kpis, setKpis] = useState<KPIs | null>(null)

  useEffect(() => {
    fetchData()
  }, [])

  async function fetchData() {
    try {
      // Fetch KPIs
      const kpisRes = await fetch('/api/alerts/kpis')
      if (kpisRes.ok) setKpis(await kpisRes.json())

      // Fetch Sensor Stats
      const sensorRes = await fetch('/api/sensors/dashboard-stats')
      if (sensorRes.ok) setSensorStats(await sensorRes.json())
    } catch (err) {
      console.error('Error fetching data:', err)
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'operational': return <CheckCircle className="w-5 h-5 text-status-ok" />
      case 'warning': return <AlertTriangle className="w-5 h-5 text-status-warning" />
      case 'error': return <AlertCircle className="w-5 h-5 text-status-critical" />
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'operational': return 'border-status-ok/20 bg-status-ok/5'
      case 'warning': return 'border-status-warning/20 bg-status-warning/5'
      case 'error': return 'border-status-critical/20 bg-status-critical/5'
    }
  }

  return (
    <div className="space-y-4">
      {/* KPIs Header */}
      {kpis && (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 bg-gradient-to-r from-primary/10 to-accent/10 rounded-lg p-4 border border-primary/20">
          <div className="text-center">
            <p className="text-xs text-muted-foreground">MTTA</p>
            <p className="text-lg font-bold text-foreground">{kpis.mtta}</p>
          </div>
          <div className="text-center">
            <p className="text-xs text-muted-foreground">MTTR</p>
            <p className="text-lg font-bold text-foreground">{kpis.mttr}</p>
          </div>
          <div className="text-center">
            <p className="text-xs text-muted-foreground">MTBF</p>
            <p className="text-lg font-bold text-foreground">{kpis.mtbf}</p>
          </div>
          <div className="text-center">
            <p className="text-xs text-muted-foreground">Availability</p>
            <p className="text-lg font-bold text-green-600">{kpis.availability}</p>
          </div>
        </div>
      )}

      {/* Machines Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {defaultMachines.map((machine) => (
          <div key={machine.id} className={`bg-card border rounded-lg p-4 hover:shadow-lg transition-shadow cursor-pointer ${getStatusColor(machine.status)}`}>
            <div className="flex items-start justify-between mb-3">
              <div className="flex-1">
                <p className="text-xs font-semibold text-muted-foreground mb-1">{machine.id}</p>
                <h3 className="text-sm font-bold text-foreground">{machine.name}</h3>
              </div>
              {getStatusIcon(machine.status)}
            </div>

            {/* Metrics */}
            <div className="space-y-2 text-xs border-b border-border pb-3 mb-3">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Temperature</span>
                <span className="font-semibold text-foreground">{machine.temperature}°C</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Uptime</span>
                <span className="font-semibold text-foreground">{machine.uptime}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-muted-foreground">Efficiency</span>
                <div className="w-12 h-1.5 bg-muted rounded-full overflow-hidden">
                  <div className="h-full bg-green-500" style={{ width: `${machine.efficiency}%` }} />
                </div>
              </div>
            </div>

            {/* Sensor Data */}
            {sensorStats && (
              <div className="space-y-2 text-xs">
                <p className="font-semibold text-foreground">Sensor Data</p>
                <div className="flex items-center gap-1">
                  <Thermometer size={12} className="text-orange-500" />
                  <span className="text-muted-foreground">Air:</span>
                  <span className="font-semibold">{sensorStats.avgAirTempK}K</span>
                </div>
                <div className="flex items-center gap-1">
                  <Thermometer size={12} className="text-red-500" />
                  <span className="text-muted-foreground">Machine:</span>
                  <span className="font-semibold">{sensorStats.avgMachineTempK}K</span>
                </div>
                <div className="flex items-center gap-1">
                  <Gauge size={12} className="text-blue-500" />
                  <span className="text-muted-foreground">RPM:</span>
                  <span className="font-semibold">{Math.round(sensorStats.avgMotorRPM)}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Zap size={12} className="text-yellow-500" />
                  <span className="text-muted-foreground">Torque:</span>
                  <span className="font-semibold">{sensorStats.avgTorqueNm.toFixed(1)}Nm</span>
                </div>
                <div className="bg-muted p-1.5 rounded text-xs">
                  <span className="text-muted-foreground">Wear: </span>
                  <span className="font-semibold">{sensorStats.avgToolWear.toFixed(2)}</span>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}
