'use client'

import { useEffect, useState } from 'react'
import { fetchWithRefresh } from '../lib/fetchWithRefresh'
import { useAuth } from '@/hooks/useAuth'
import { Cpu, AlertCircle, TrendingUp, Clock, Users, Wrench, Thermometer, Gauge, Zap } from 'lucide-react'
import { StatusCard } from '@/components/dashboard/status-card'
import { RecentAlerts } from '@/components/dashboard/recent-alerts'
import { MachineGrid } from '@/components/dashboard/machine-grid'
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid,
  Tooltip, Legend, ResponsiveContainer,
} from 'recharts'

// API proxy routes are used; no direct API URL needed

interface KPIs {
  mtta: number
  mttr: number
  mtbf: number
  availability: number
  totalAlertes: number
}

interface SensorStats {
  avgAirTempK: number
  avgMachineTempK: number
  avgMotorRPM: number
  avgToolWear: number
  avgTorqueNm: number
  latestReadings: any[]
}

interface Alert {
  id: string
  machineName: string
  ligneProduction: string
  priority: string
  statut: string
  createdAt: string
}

export default function DashboardPage() {
  const { user, loading } = useAuth()
  const [kpis, setKpis] = useState<KPIs>({
    mtta: 15.5,
    mttr: 45.2,
    mtbf: 120.8,
    availability: 98.5,
    totalAlertes: 12,
  })
  const [sensorStats, setSensorStats] = useState<SensorStats>({
    avgAirTempK: 298.5,
    avgMachineTempK: 315.2,
    avgMotorRPM: 2500,
    avgToolWear: 0.35,
    avgTorqueNm: 125.6,
    latestReadings: [],
  })
  const [alerts, setAlerts] = useState<Alert[]>([])
  const [counts, setCounts] = useState({ 
    total: 0, 
    actives: 0, 
    critiques: 0,
    assistance: 0,
    resolues: 0, 
    techniciens: 0,
    lastAlertPriority: '' as string
  })

  useEffect(() => {
    if (!user) return
    fetchData()
    
    // Auto-refresh every 30 seconds
    const interval = setInterval(() => {
      fetchData()
    }, 30000)
    
    return () => clearInterval(interval)
  }, [user])

  async function fetchData() {
    try {
      // Alertes - use proxy
      const alertsRes = await fetchWithRefresh('/api/alerts')
      
      console.log('Alerts response status:', alertsRes.status)
      
      if (alertsRes.ok) {
        const data: Alert[] = await alertsRes.json()
        
        // Trier par date décroissante (la plus récente en premier)
        data.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
        
        setAlerts(data.slice(0, 5))
        
        // Debug: voir tous les statuts et priorités
        console.log('🔍 Toutes les alertes (triées):', data.map(a => ({ statut: a.statut, priority: a.priority, date: a.createdAt })))
        
        const activeAlerts = data.filter(a => a.statut === 'DECLENCHEE' || a.statut === 'EN_COURS')
        console.log('🔍 Alertes actives:', activeAlerts.length, activeAlerts.map(a => ({ priority: a.priority, date: a.createdAt })))
        
        // Get the last (most recent) active alert priority
        const lastActiveAlert = activeAlerts.length > 0 ? activeAlerts[0] : null
        const lastAlertPriority = lastActiveAlert?.priority?.toUpperCase() || ''
        console.log('🔍 Dernière alerte active:', lastActiveAlert?.priority, lastActiveAlert?.createdAt)
        
        setCounts({
          total:       data.length,
          actives:     activeAlerts.length,
          critiques:   activeAlerts.filter(a => a.priority?.toUpperCase() === 'CRITIQUE').length,
          assistance:  activeAlerts.filter(a => a.priority?.toUpperCase() === 'ASSISTANCE').length,
          resolues:    data.filter(a => a.statut === 'RESOLUE').length,
          techniciens: 0,
          lastAlertPriority: lastAlertPriority,
        })
      } else {
        console.error('Failed to fetch alerts:', alertsRes.status)
      }

      // KPIs (seulement pour ADMIN, SUPER_ADMIN, SUPERVISEUR)
      if (['SUPER_ADMIN', 'ADMIN', 'SUPERVISEUR'].includes(user!.role)) {
        const kpisRes = await fetchWithRefresh('/api/alerts/kpis')
        
        console.log('KPIs response status:', kpisRes.status)
        
        if (kpisRes.ok) {
          const kpisData = await kpisRes.json()
          console.log('KPIs data received:', kpisData)
          setKpis(kpisData)
        } else {
          console.error('Failed to fetch KPIs:', kpisRes.status)
        }

        // Sensor Stats (optional - graceful degradation if endpoint not ready)
        try {
          const sensorRes = await fetchWithRefresh('/api/sensors/dashboard-stats')
          
          if (sensorRes.ok) {
            const sensorData = await sensorRes.json()
            console.log(' Sensor data received:', sensorData)
            setSensorStats(sensorData)
          } else if (sensorRes.status === 404) {
            console.warn(' Sensor stats endpoint not yet configured (404). Using default values.')
          } else {
            console.error('Failed to fetch sensor stats:', sensorRes.status)
          }
        } catch (error) {
          console.warn(' Could not fetch sensor stats, using defaults:', error)
        }
      }

    } catch (err) {
      console.error('Erreur fetch dashboard:', err)
    }
  }

  if (loading) return (
    <div className="flex items-center justify-center h-64">
      <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary" />
    </div>
  )

  // Helper function to get status based on last alert priority
  const getActiveAlertStatus = (): 'ok' | 'warning' | 'critical' => {
    console.log('🔍 getActiveAlertStatus - actives:', counts.actives, 'lastAlertPriority:', counts.lastAlertPriority)
    if (counts.actives === 0) return 'ok'
    if (counts.lastAlertPriority === 'CRITIQUE') return 'critical'
    if (counts.lastAlertPriority === 'ASSISTANCE') return 'warning'
    return 'ok'
  }

  // ─── TECHNICIEN ───────────────────────────────────────────
  if (user?.role === 'TECHNICIEN') {
    return (
      <div className="space-y-6">
        <div className="flex flex-col gap-2">
          <h1 className="text-3xl font-bold text-foreground">
            Hello, {user.prenom} 👋
          </h1>
          <p className="text-muted-foreground">Your active interventions</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <StatusCard
            title="Active Alerts"
            value={counts.actives}
            status={getActiveAlertStatus()}
            icon={<AlertCircle className="w-5 h-5" />}
          />
          <StatusCard
            title="Total Alerts"
            value={counts.total}
            status="ok"
            hideStatus
            icon={<Cpu className="w-5 h-5" />}
          />
          <StatusCard
            title="Resolved"
            value={counts.resolues}
            status="ok"
            hideStatus
            icon={<Wrench className="w-5 h-5" />}
          />
        </div>

        <div>
          <h2 className="text-lg font-bold text-foreground mb-4">Recent Alerts</h2>
          <RecentAlerts />
        </div>
      </div>
    )
  }

  // ─── SUPERVISEUR ──────────────────────────────────────────
  if (user?.role === 'SUPERVISEUR') {
    return (
      <div className="space-y-6">
        <div className="flex flex-col gap-2">
          <h1 className="text-3xl font-bold text-foreground">
            Dashboard — Supervisor
          </h1>
          <p className="text-muted-foreground">Alerts and KPIs tracking</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <StatusCard 
            title="Active Alerts"  
            value={counts.actives}  
            status={getActiveAlertStatus()} 
            icon={<AlertCircle className="w-5 h-5" />} 
          />
          <StatusCard title="Total Alerts"    value={counts.total}    status="ok" hideStatus icon={<Cpu className="w-5 h-5" />} />
          <StatusCard title="Resolved"         value={counts.resolues} status="ok" hideStatus icon={<Wrench className="w-5 h-5" />} />
          <StatusCard title="MTTA"             value={kpis?.mtta ? kpis.mtta.toFixed(1) + ' min' : '—'} status="ok" hideStatus icon={<Clock className="w-5 h-5" />} />
        </div>

        {kpis && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-card border border-border rounded-lg p-6 text-center">
              <p className="text-muted-foreground text-sm">MTTA</p>
              <p className="text-2xl font-bold text-foreground">{kpis.mtta.toFixed(1)} <span className="text-sm">min</span></p>
            </div>
            <div className="bg-card border border-border rounded-lg p-6 text-center">
              <p className="text-muted-foreground text-sm">MTTR</p>
              <p className="text-2xl font-bold text-foreground">{kpis.mttr.toFixed(1)} <span className="text-sm">min</span></p>
            </div>
            <div className="bg-card border border-border rounded-lg p-6 text-center">
              <p className="text-muted-foreground text-sm">Availability (cumulatif)</p>
              <p className="text-2xl font-bold text-green-600">{kpis.availability.toFixed(1)} <span className="text-sm">%</span></p>
            </div>
          </div>
        )}

        <div>
          <h2 className="text-lg font-bold text-foreground mb-4">Recent Alerts</h2>
          <RecentAlerts />
        </div>
      </div>
    )
  }

  // ─── ADMIN / SUPER_ADMIN ──────────────────────────────────
  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold text-foreground">
          {user?.role === 'SUPER_ADMIN' ? ' Super Admin' : ' Admin'} — Global Dashboard
        </h1>
        <p className="text-muted-foreground">
          Logged in as {user?.prenom} {user?.nom}
        </p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatusCard 
          title="Active Alerts"  
          value={counts.actives}  
          status={getActiveAlertStatus()} 
          icon={<AlertCircle className="w-5 h-5" />} 
        />
        <StatusCard title="Total Alerts"    value={counts.total}    status="ok" hideStatus icon={<Cpu className="w-5 h-5" />} />
        <StatusCard title="Resolved"         value={counts.resolues} status="ok" hideStatus icon={<TrendingUp className="w-5 h-5" />} />
        <StatusCard title="Availability (cumulatif)"    value={kpis.availability ? kpis.availability.toFixed(1) + '%' : '—'} status="ok" hideStatus icon={<Wrench className="w-5 h-5" />} />
      </div>

      {/* Machine Grid with KPIs */}
      <div>
        <h2 className="text-lg font-bold text-foreground mb-4">Machine Status</h2>
        <MachineGrid kpis={kpis} sensorStats={sensorStats} />
      </div>

      {/* Recent Alerts */}
      <div>
        <h2 className="text-lg font-bold text-foreground mb-4">Recent Alerts</h2>
        <RecentAlerts />
      </div>
    </div>
  )
}