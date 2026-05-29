'use client'

import { Clock, AlertTriangle, AlertCircle, User, Users, Shield } from 'lucide-react'
import { type EscalationLevel } from '@/lib/escalation-config'

interface EscalationBadgeProps {
  level: EscalationLevel
  elapsedMinutes: number
  timeToNext: number
  nextLevel: EscalationLevel | null
  showTimer?: boolean
  size?: 'sm' | 'md' | 'lg'
}

export function EscalationBadge({
  level,
  elapsedMinutes,
  timeToNext,
  nextLevel,
  showTimer = true,
  size = 'md',
}: EscalationBadgeProps) {
  const getIcon = () => {
    switch (level.level) {
      case 0:
        return <User className={size === 'sm' ? 'w-3 h-3' : 'w-4 h-4'} />
      case 1:
        return <Users className={size === 'sm' ? 'w-3 h-3' : 'w-4 h-4'} />
      case 2:
        return <Shield className={size === 'sm' ? 'w-3 h-3' : 'w-4 h-4'} />
      default:
        return <AlertCircle className={size === 'sm' ? 'w-3 h-3' : 'w-4 h-4'} />
    }
  }

  const sizeClasses = {
    sm: 'text-xs px-2 py-0.5',
    md: 'text-xs px-2.5 py-1',
    lg: 'text-sm px-3 py-1.5',
  }

  return (
    <div className="flex flex-col gap-1">
      {/* Badge principal */}
      <div className={`inline-flex items-center gap-1.5 rounded-full font-medium ${level.bgColor} ${level.color} ${sizeClasses[size]}`}>
        {getIcon()}
        <span>Niveau {level.level}: {level.name}</span>
      </div>

      {/* Timer */}
      {showTimer && (
        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          <Clock className="w-3 h-3" />
          <span>
            Depuis {elapsedMinutes} min
            {nextLevel && timeToNext > 0 && (
              <span className="text-status-warning ml-2">
                → {nextLevel.name} dans {timeToNext} min
              </span>
            )}
            {!nextLevel && (
              <span className="text-status-critical ml-2">
                (Niveau max atteint)
              </span>
            )}
          </span>
        </div>
      )}
    </div>
  )
}

interface EscalationProgressProps {
  elapsedMinutes: number
  maxMinutes?: number
}

export function EscalationProgress({ elapsedMinutes, maxMinutes = 15 }: EscalationProgressProps) {
  const percentage = Math.min((elapsedMinutes / maxMinutes) * 100, 100)
  
  const getColor = () => {
    if (elapsedMinutes >= 15) return 'bg-status-critical'
    if (elapsedMinutes >= 5) return 'bg-status-warning'
    return 'bg-status-ok'
  }

  return (
    <div className="w-full">
      <div className="flex justify-between text-xs text-muted-foreground mb-1">
        <span>0 min</span>
        <span className="text-status-warning">5 min</span>
        <span className="text-status-critical">15 min</span>
      </div>
      <div className="h-2 bg-muted rounded-full overflow-hidden">
        <div
          className={`h-full transition-all duration-500 ${getColor()}`}
          style={{ width: `${percentage}%` }}
        />
      </div>
      <div className="flex justify-between text-[10px] text-muted-foreground mt-0.5">
        <span>Technicien</span>
        <span>Superviseur</span>
        <span>Admin</span>
      </div>
    </div>
  )
}

interface EscalationTimelineProps {
  createdAt: string
  currentLevel: number
}

export function EscalationTimeline({ createdAt, currentLevel }: EscalationTimelineProps) {
  const levels = [
    { name: 'Technicien', time: '0 min', reached: currentLevel >= 0 },
    { name: 'Superviseur', time: '5 min', reached: currentLevel >= 1 },
    { name: 'Admin', time: '15 min', reached: currentLevel >= 2 },
  ]

  return (
    <div className="flex items-center gap-2">
      {levels.map((level, index) => (
        <div key={level.name} className="flex items-center">
          {/* Point */}
          <div className={`flex flex-col items-center`}>
            <div
              className={`w-3 h-3 rounded-full ${
                level.reached
                  ? index === 2
                    ? 'bg-status-critical'
                    : index === 1
                    ? 'bg-status-warning'
                    : 'bg-status-ok'
                  : 'bg-muted'
              }`}
            />
            <span className="text-[10px] text-muted-foreground mt-1">{level.time}</span>
          </div>
          
          {/* Ligne de connexion */}
          {index < levels.length - 1 && (
            <div
              className={`w-8 h-0.5 mx-1 ${
                levels[index + 1].reached
                  ? index === 1
                    ? 'bg-status-critical'
                    : 'bg-status-warning'
                  : 'bg-muted'
              }`}
            />
          )}
        </div>
      ))}
    </div>
  )
}
