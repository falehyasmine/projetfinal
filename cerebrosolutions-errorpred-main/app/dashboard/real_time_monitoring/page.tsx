'use client'

import {
  Thermometer, Zap, Wrench,
  Activity, Wifi, WifiOff, AlertCircle, AlertTriangle,
  CheckCircle, RefreshCw, Radio,
} from 'lucide-react'
import { useState, useEffect, useCallback } from 'react'
import {
  AreaChart, Area, LineChart, Line,
  XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, ReferenceLine,
} from 'recharts'
import { fetchWithRefresh } from '../../lib/fetchWithRefresh'

// ─── Types ────────────────────────────────────────────────────────────────────

interface SensorData {
  ambientTemperature?: number
  temperature?:        number
  current?:            number
  vibration?:          number
  createdAt?:          string
}

interface HistoryPoint {
  time:        string
  airTemp:     number | null
  machineTemp: number | null
  current:     number | null
  vibration:   number | null
}

type BrokerStatus = 'connecting' | 'connected' | 'disconnected' | 'error'

// ─── Helpers ─────────────────────────────────────────────────────────────────

const ts = () =>
  new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', second: '2-digit' })

const toKelvin = (celsius?: number | null) =>
  celsius == null ? null : parseFloat((celsius + 273.15).toFixed(1))

// ─── Custom Tooltip ───────────────────────────────────────────────────────────

function CustomTooltip({ active, payload, label, unit, color }: {
  active?: boolean; payload?: Array<{ value: number }>
  label?: string;   unit: string; color: string
}) {
  if (!active || !payload?.length) return null
  return (
    <div className="bg-card border border-border rounded-lg px-3 py-2 text-xs shadow-lg">
      <p className="text-muted-foreground mb-1">{label}</p>
      <p className="font-bold" style={{ color }}>
        {payload[0].value != null ? `${payload[0].value} ${unit}` : '—'}
      </p>
    </div>
  )
}

// ─── Chart Card ───────────────────────────────────────────────────────────────

interface ChartCardProps {
  title: string; unit: string; icon: React.ReactNode
  value: string; valueColor?: string; accent: string
  data: HistoryPoint[]; dataKey: keyof HistoryPoint
  domain?: [number | 'auto', number | 'auto']
  threshold?: number; gradient?: boolean; sub?: string
}

function ChartCard({ title, unit, icon, value, valueColor, accent, data, dataKey,
  domain, threshold, gradient = true, sub }: ChartCardProps) {
  const gid = `grad-${String(dataKey)}`
  const chartProps = {
    data,
    margin: { top: 6, right: 4, left: -24, bottom: 0 },
  }
  const axisProps = {
    xAxis: (
      <XAxis dataKey="time"
        tick={{ fontSize: 9, fill: 'hsl(var(--muted-foreground))' }}
        interval="preserveStartEnd" tickLine={false} axisLine={false} />
    ),
    yAxis: (
      <YAxis domain={domain ?? ['auto', 'auto']}
        tick={{ fontSize: 9, fill: 'hsl(var(--muted-foreground))' }}
        tickLine={false} axisLine={false} />
    ),
    grid:    <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" opacity={0.4} />,
    tooltip: <Tooltip content={<CustomTooltip unit={unit} color={accent} />} />,
    ref:     threshold != null
      ? <ReferenceLine y={threshold} stroke="#ef4444" strokeDasharray="4 2" strokeWidth={1}
          label={{ value: `⚠ ${threshold}`, fontSize: 9, fill: '#ef4444', position: 'insideTopRight' }} />
      : null,
  }

  return (
    <div className="bg-card border border-border rounded-lg p-5 flex flex-col gap-3">
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-2 min-w-0">
          <span className="text-muted-foreground shrink-0">{icon}</span>
          <div className="min-w-0">
            <p className="text-sm font-semibold text-foreground truncate">{title}</p>
            {sub && <p className="text-xs text-muted-foreground mt-0.5">{sub}</p>}
          </div>
        </div>
        <p className="text-2xl font-bold tabular-nums shrink-0 leading-none mt-0.5"
           style={{ color: valueColor ?? accent }}>{value}</p>
      </div>

      <ResponsiveContainer width="100%" height={130}>
        {gradient ? (
          <AreaChart {...chartProps}>
            <defs>
              <linearGradient id={gid} x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%"  stopColor={accent} stopOpacity={0.28} />
                <stop offset="95%" stopColor={accent} stopOpacity={0} />
              </linearGradient>
            </defs>
            {axisProps.grid}{axisProps.xAxis}{axisProps.yAxis}
            {axisProps.tooltip}{axisProps.ref}
            <Area type="monotone" dataKey={String(dataKey)} stroke={accent} strokeWidth={2}
              fill={`url(#${gid})`} dot={false} connectNulls isAnimationActive={false} />
          </AreaChart>
        ) : (
          <LineChart {...chartProps}>
            {axisProps.grid}{axisProps.xAxis}{axisProps.yAxis}
            {axisProps.tooltip}{axisProps.ref}
            <Line type="monotone" dataKey={String(dataKey)} stroke={accent} strokeWidth={2}
              dot={false} connectNulls isAnimationActive={false} />
          </LineChart>
        )}
      </ResponsiveContainer>

      <p className="text-xs text-muted-foreground">{data.length} readings · interval 10 s</p>
    </div>
  )
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function MonitoringPage() {
  const [sensors, setSensors]           = useState<SensorData>({})
  const [brokerStatus, setBrokerStatus] = useState<BrokerStatus>('connecting')
  const [lastUpdate, setLastUpdate]     = useState('—')
  const [history, setHistory]           = useState<HistoryPoint[]>([])
  const [msgCount, setMsgCount]         = useState(0)

  const pushHistory = useCallback((s: SensorData) => {
    const current = s.current ?? null
    const vibration = s.vibration ?? null
    const airTempK = toKelvin(s.ambientTemperature)
    const machineTempK = toKelvin(s.temperature)
    setHistory(prev => [...prev.slice(-49), {
      time:        ts(),
      airTemp:     airTempK,
      machineTemp: machineTempK,
      current,
      vibration,
    }])
  }, [])

  useEffect(() => {
    const fetchLatestMonitoring = async () => {
      try {
        const response = await fetchWithRefresh('/api/sensors/latest-monitoring')
        if (!response.ok) {
          setBrokerStatus('error')
          return
        }

        const data: SensorData = await response.json()
        setSensors(data)
        setLastUpdate(ts())
        setMsgCount(c => c + 1)
        setBrokerStatus('connected')
        pushHistory(data)
      } catch {
        setBrokerStatus('disconnected')
      }
    }

    fetchLatestMonitoring()
    const interval = setInterval(fetchLatestMonitoring, 5000)
    return () => clearInterval(interval)
  }, [pushHistory])

  // Live values
  const airTempK  = toKelvin(sensors.ambientTemperature)
  const machTempK = toKelvin(sensors.temperature)
  const current   = sensors.current ?? null
  const vibration = sensors.vibration ?? null

  const airAlert  = airTempK  != null && airTempK  > 323.15
  const machAlert = machTempK != null && machTempK > 353.15

  const brokerBadge = {
    connected:    { label: 'Backend connected', icon: <Wifi      className="w-4 h-4" />,                  cls: 'text-status-ok' },
    connecting:   { label: 'Connecting…',    icon: <RefreshCw className="w-4 h-4 animate-spin" />,       cls: 'text-status-warning' },
    disconnected: { label: 'Disconnected',    icon: <WifiOff   className="w-4 h-4" />,                    cls: 'text-status-critical' },
    error:        { label: 'Backend error', icon: <WifiOff   className="w-4 h-4" />,                    cls: 'text-status-critical' },
  }[brokerStatus]

  return (
    <div className="space-y-6">

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Real-time Monitoring</h1>
          <p className="text-muted-foreground mt-1">Machine_01 — Line_A</p>
        </div>
        <div className="flex items-center gap-3 flex-wrap">
          <div className={`flex items-center gap-2 text-sm font-medium ${brokerBadge.cls}`}>
            {brokerBadge.icon}<span>{brokerBadge.label}</span>
          </div>
          <div className="flex items-center gap-2 px-3 py-1.5 bg-card border border-border rounded-lg text-xs text-muted-foreground">
            <Radio className="w-3.5 h-3.5 text-status-ok animate-pulse" />
            <span>{msgCount} messages received</span>
          </div>
          <div className="flex items-center gap-2 px-3 py-1.5 bg-card border border-border rounded-lg text-xs text-muted-foreground">
            <Activity className="w-3.5 h-3.5" /><span>Updated: {lastUpdate}</span>
          </div>
        </div>
      </div>

      {/* Charts grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <ChartCard title="Ambient Air Temperature" unit="K"
          icon={<Thermometer className="w-4 h-4" />}
          value={airTempK != null ? `${airTempK} K` : '—'}
          accent="#3b82f6" valueColor={airAlert ? '#ef4444' : '#3b82f6'}
          data={history} dataKey="airTemp" domain={[273.15, 353.15]} threshold={323.15}
          sub="DHT22 · Threshold: 323.15 K" />

        <ChartCard title="Machine Temperature" unit="K"
          icon={<Thermometer className="w-4 h-4" />}
          value={machTempK != null ? `${machTempK} K` : '—'}
          accent="#f59e0b" valueColor={machAlert ? '#ef4444' : '#f59e0b'}
          data={history} dataKey="machineTemp" domain={[273.15, 393.15]} threshold={353.15}
          sub="DS18B20 · Threshold: 353.15 K" />

        <ChartCard title="Courant" unit="A"
          icon={<Zap className="w-4 h-4" />}
          value={current != null ? `${current} A` : '—'}
          accent="#f97316" data={history} dataKey="current" domain={[0, 'auto']} />

        <ChartCard title="Vibration" unit=""
          icon={<Activity className="w-4 h-4" />}
          value={vibration != null ? `${vibration}` : '—'}
          accent="#84cc16" data={history} dataKey="vibration"
          domain={[0, 'auto']} />
      </div>

    </div>
  )
}
