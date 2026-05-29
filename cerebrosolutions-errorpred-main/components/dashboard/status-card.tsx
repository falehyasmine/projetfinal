'use client'

import { ArrowUpRight, ArrowDownRight } from 'lucide-react'

interface StatusCardProps {
  title: string
  value: string | number
  unit?: string
  status: 'ok' | 'warning' | 'critical'
  trend?: number
  icon?: React.ReactNode
  hideStatus?: boolean
}

export function StatusCard({ title, value, unit, status, trend, icon, hideStatus }: StatusCardProps) {
  const statusColors = {
    ok: 'bg-status-ok/10 text-status-ok border-status-ok/20',
    warning: 'bg-status-warning/10 text-status-warning border-status-warning/20',
    critical: 'bg-status-critical/10 text-status-critical border-status-critical/20',
  }

  const statusDot = {
    ok: 'bg-status-ok',
    warning: 'bg-status-warning',
    critical: 'bg-status-critical',
  }

  const statusLabel = {
    ok: 'Normal',
    warning: 'Warnings',
    critical: 'Critical',
  }

  return (
    <div className="bg-card border border-border rounded-lg p-6">
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <p className="text-sm text-muted-foreground mb-1">{title}</p>
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-bold text-foreground">{value}</span>
            {unit && <span className="text-sm text-muted-foreground">{unit}</span>}
          </div>
        </div>
        {icon && (
          <div className={`p-2 rounded-lg ${statusColors[status]}`}>
            {icon}
          </div>
        )}
      </div>

      <div className="flex items-center justify-between">
        {!hideStatus && (
          <div className={`flex items-center gap-1 px-2 py-1 rounded border ${statusColors[status]}`}>
            <div className={`w-2 h-2 rounded-full ${statusDot[status]} animate-pulse`} />
            <span className="text-xs font-medium">{statusLabel[status]}</span>
          </div>
        )}

        {trend !== undefined && (
          <div className={`flex items-center gap-1 text-xs font-semibold ${trend >= 0 ? 'text-status-ok' : 'text-status-critical'}`}>
            {trend >= 0 ? (
              <ArrowUpRight size={14} />
            ) : (
              <ArrowDownRight size={14} />
            )}
            <span>{Math.abs(trend)}%</span>
          </div>
        )}
      </div>
    </div>
  )
}
