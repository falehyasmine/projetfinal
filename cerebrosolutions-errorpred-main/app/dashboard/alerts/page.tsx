'use client'

import { AlertCircle, AlertTriangle, CheckCircle, Filter, Download, Loader2 } from 'lucide-react'
import { useState, useEffect } from 'react'
import jsPDF from 'jspdf'
import autoTable from 'jspdf-autotable'

// Backend alert interface - REAL structure from your API
interface BackendAlert {
  id: string
  machineName: string
  ligneProduction: string
  priority: 'CRITIQUE' | 'MAJEURE' | 'MINEURE' | 'INFO' | 'ASSISTANCE'
  statut: 'ACTIVE' | 'ACQUITTEE' | 'INTERVENTION' | 'RESOLUE' | 'ANNULEE' | 'DECLENCHEE'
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

// Frontend alert interface
interface Alert {
  id: string
  machine: string
  message: string
  severity: 'critical' | 'warning' | 'info'
  timestamp: string
  resolved: boolean
  code: string
  recommendation: string
  dateFin?: string | null
  statut: string
}

export default function AlertsPage() {
  const [filter, setFilter] = useState<'all' | 'critical' | 'warning' | 'active' | 'resolved'>('all')
  const [allAlerts, setAllAlerts] = useState<Alert[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  // Map backend priority to frontend severity
  const mapSeverity = (priority: string): 'critical' | 'warning' | 'info' => {
    switch (priority) {
      case 'CRITIQUE':
        return 'critical'
      case 'MAJEURE':
      case 'ASSISTANCE':  // ← ASSISTANCE mapped to warning
        return 'warning'
      case 'MINEURE':
      case 'INFO':
        return 'info'
      default:
        return 'info'
    }
  }

  // Check if alert is resolved
  const isResolved = (statut: string): boolean => {
    return statut === 'RESOLUE' || statut === 'ANNULEE'
  }

  // Generate recommendation based on priority and description
  const generateRecommendation = (priority: string, description: string | null, descriptionResolution?: string | null): string => {
    if (descriptionResolution) return descriptionResolution
    if (description) return description
    
    switch (priority) {
      case 'CRITIQUE':
        return 'Immediate intervention required - Critical issue'
      case 'ASSISTANCE':
        return 'Assistance requested - Operator needs help'
      case 'MAJEURE':
        return 'Urgent attention needed - Major issue'
      case 'MINEURE':
        return 'Schedule maintenance inspection'
      default:
        return 'Monitor situation and take action if needed'
    }
  }

  // Format date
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

  // Load alerts from backend
  useEffect(() => {
    const fetchAlerts = async () => {
      try {
        setLoading(true)
        setError(null)
        
        console.log('Fetching alerts from /api/alerts...')
        const response = await fetch('/api/alerts', {
          credentials: 'include',
          headers: {
            'Content-Type': 'application/json',
          }
        })
        
        console.log('API Response status:', response.status)
        console.log('API Response ok:', response.ok)
        
        if (response.status === 401) {
          // Token expired or invalid - redirect to login
          console.error('Unauthorized - token expired. Redirecting to login...')
          window.location.href = '/login'
          return
        }
        
        if (!response.ok) {
          const errorText = await response.text()
          console.error('API Error:', response.status, errorText)
          throw new Error(`Error loading alerts: ${response.status} - ${errorText}`)
        }

        const data = await response.json()
        
        console.log('=== RAW API RESPONSE ===')
        console.log('Full response:', data)
        console.log('data.data:', data.data)
        console.log('Type of data:', typeof data)
        console.log('Is array?:', Array.isArray(data))
        console.log('Is data.data array?:', Array.isArray(data.data))
        console.log('Keys:', Object.keys(data))
        
        // Map backend data to frontend format
        let alerts = []
        
        // Try different response structures
        if (Array.isArray(data)) {
          console.log('✓ Response is direct array')
          alerts = data
        } else if (data.data && Array.isArray(data.data)) {
          console.log('✓ Response has data.data array')
          alerts = data.data
        } else if (data.ok && data.data) {
          console.log('✓ Response has ok=true and data')
          alerts = Array.isArray(data.data) ? data.data : []
        } else {
          console.warn('⚠ Unknown response structure:', data)
          console.warn('Setting alerts to empty array')
          alerts = []
        }
        
        console.log('Extracted alerts array:', alerts)
        console.log('Number of alerts to map:', alerts.length)
        
        if (alerts.length === 0) {
          console.warn('⚠ No alerts found in response!')
        }
        
        // Sort alerts by creation date (newest first)
        alerts.sort((a: BackendAlert, b: BackendAlert) => {
          return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
        })
        
        console.log('First alert after sorting (newest):', alerts[0])
        
        const mappedAlerts: Alert[] = alerts.map((alert: BackendAlert, index: number) => {
          console.log(`Mapping alert ${index + 1}/${alerts.length}:`, alert)
          
          const severity = mapSeverity(alert.priority)
          const resolved = isResolved(alert.statut)
          
          console.log(`  → Alert ${alert.id}:`, {
            priority: alert.priority,
            severity: severity,
            statut: alert.statut,
            resolved: resolved,
            resolvedAt: alert.resolvedAt
          })
          
          return {
            id: alert.id,
            machine: alert.machineName,
            message: alert.description || `Alert on ${alert.machineName} - ${alert.ligneProduction}`,
            severity: severity,
            timestamp: formatDate(alert.createdAt),
            resolved: resolved,
            code: `${alert.priority}_${alert.id.substring(0, 3)}`,
            recommendation: generateRecommendation(alert.priority, alert.description, alert.descriptionResolution),
            dateFin: alert.resolvedAt,
            statut: alert.statut
          }
        })

        console.log('Total mapped alerts:', mappedAlerts.length)
        console.log('Critical alerts:', mappedAlerts.filter(a => a.severity === 'critical').length)
        console.log('Active alerts:', mappedAlerts.filter(a => !a.resolved).length)
        console.log('Resolved alerts:', mappedAlerts.filter(a => a.resolved).length)

        setAllAlerts(mappedAlerts)
      } catch (err) {
        console.error('Error loading alerts:', err)
        setError(err instanceof Error ? err.message : 'Unknown error')
      } finally {
        setLoading(false)
      }
    }

    fetchAlerts()
    
    // Refresh alerts every 30 seconds
    const interval = setInterval(fetchAlerts, 30000)
    
    return () => clearInterval(interval)
  }, [])

  // Get severity icon
  const getSeverityIcon = (severity: string) => {
    switch (severity) {
      case 'critical':
        return <AlertCircle className="w-5 h-5 text-status-critical" />
      case 'warning':
        return <AlertTriangle className="w-5 h-5 text-status-warning" />
      case 'info':
        return <CheckCircle className="w-5 h-5 text-status-ok" />
    }
  }

  // Filter alerts
  const filterAlerts = () => {
    return allAlerts.filter((alert) => {
      if (filter === 'critical') return alert.severity === 'critical'
      if (filter === 'warning') return alert.severity === 'warning'
      if (filter === 'active') return !alert.resolved
      if (filter === 'resolved') return alert.resolved
      return true
    })
  }

  // Get severity color
  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'critical':
        return 'bg-status-critical/10 border-l-4 border-status-critical'
      case 'warning':
        return 'bg-status-warning/10 border-l-4 border-status-warning'
      case 'info':
        return 'bg-status-ok/10 border-l-4 border-status-ok'
    }
  }

  // Resolve alert
  const handleResolve = async (alertId: string) => {
    try {
      const response = await fetch(`/api/alerts/${alertId}/resolve`, {
        method: 'PATCH',
        credentials: 'include',
        headers: {
          'Content-Type': 'application/json',
        }
      })
      
      if (!response.ok) {
        throw new Error('Error resolving alert')
      }

      // Update alert locally
      setAllAlerts(prev => prev.map(alert => 
        alert.id === alertId ? { ...alert, resolved: true } : alert
      ))
    } catch (err) {
      console.error('Error:', err)
    }
  }

  // Export alerts to PDF
  const handleExportReport = () => {
    try {
      const doc = new jsPDF()
      
      // Add title
      doc.setFontSize(18)
      doc.text('Alerts Management Report', 14, 20)
      
      // Add date
      doc.setFontSize(11)
      doc.text(`Generated on: ${new Date().toLocaleString('en-GB')}`, 14, 30)
      
      // Add statistics
      doc.setFontSize(12)
      doc.text('Statistics:', 14, 40)
      doc.setFontSize(10)
      doc.text(`Total Alerts: ${allAlerts.length}`, 20, 47)
      doc.text(`Critical Active: ${criticalCount}`, 20, 54)
      doc.text(`Warning Active: ${warningCount}`, 20, 61)
      doc.text(`Resolved Today: ${resolvedToday}`, 20, 68)
      
      // Prepare table data
      const tableData = allAlerts.map(alert => [
        alert.machine,
        alert.message || 'N/A',
        alert.severity.toUpperCase(),
        alert.resolved ? 'Resolved' : 'Active',
        alert.timestamp,
      ])
      
      // Add table
      autoTable(doc, {
        head: [['Machine', 'Message', 'Severity', 'Status', 'Timestamp']],
        body: tableData,
        startY: 75,
        styles: { fontSize: 8, cellPadding: 2 },
        headStyles: { fillColor: [41, 128, 185], textColor: 255 },
        alternateRowStyles: { fillColor: [245, 245, 245] },
        columnStyles: {
          0: { cellWidth: 30 },
          1: { cellWidth: 60 },
          2: { cellWidth: 25 },
          3: { cellWidth: 25 },
          4: { cellWidth: 40 },
        },
        didDrawCell: (data) => {
          // Color code severity
          if (data.column.index === 2 && data.section === 'body') {
            const severity = allAlerts[data.row.index].severity
            if (severity === 'critical') {
              doc.setTextColor(220, 38, 38)
            } else if (severity === 'warning') {
              doc.setTextColor(234, 179, 8)
            } else {
              doc.setTextColor(34, 197, 94)
            }
          }
        }
      })
      
      // Save PDF
      doc.save(`alerts_report_${new Date().toISOString().split('T')[0]}.pdf`)
      
      console.log('PDF Report exported successfully!')
    } catch (err) {
      console.error('Error exporting PDF report:', err)
    }
  }

  // Calculate statistics
  const filtered = filterAlerts()
  const criticalCount = allAlerts.filter((a) => a.severity === 'critical' && !a.resolved).length
  const warningCount = allAlerts.filter((a) => a.severity === 'warning' && !a.resolved).length
  
  // Calculate resolved today using dateFin
  const resolvedToday = allAlerts.filter((a) => {
    if (!a.resolved || !a.dateFin) return false
    const today = new Date()
    const resolvedDate = new Date(a.dateFin)
    
    return (
      resolvedDate.getDate() === today.getDate() &&
      resolvedDate.getMonth() === today.getMonth() &&
      resolvedDate.getFullYear() === today.getFullYear()
    )
  }).length

  console.log('=== STATISTICS ===')
  console.log('Total alerts:', allAlerts.length)
  console.log('Critical active alerts:', criticalCount)
  console.log('Warning active alerts:', warningCount)
  console.log('Resolved today:', resolvedToday)

  // Loading state
  if (loading) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="flex flex-col items-center gap-4">
          <Loader2 className="w-8 h-8 animate-spin text-primary" />
          <p className="text-muted-foreground">Loading alerts...</p>
        </div>
      </div>
    )
  }

  // Error state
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
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Alerts Management</h1>
          <p className="text-muted-foreground mt-1">Track all machine alerts and maintenance issues</p>
        </div>
        <button 
          onClick={handleExportReport}
          className="flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors"
        >
          <Download size={18} />
          <span>Export Report</span>
        </button>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-card border border-border rounded-lg p-4">
          <p className="text-xs text-muted-foreground mb-2">Total Alerts</p>
          <p className="text-2xl font-bold text-foreground">{allAlerts.length}</p>
        </div>
        <div className="bg-card border border-border rounded-lg p-4 border-l-4 border-l-status-critical">
          <p className="text-xs text-muted-foreground mb-2">Critical Active</p>
          <p className="text-2xl font-bold text-status-critical">{criticalCount}</p>
        </div>
        <div className="bg-card border border-border rounded-lg p-4 border-l-4 border-l-status-warning">
          <p className="text-xs text-muted-foreground mb-2">Warning Active</p>
          <p className="text-2xl font-bold text-status-warning">{warningCount}</p>
        </div>
        <div className="bg-card border border-border rounded-lg p-4 border-l-4 border-l-status-ok">
          <p className="text-xs text-muted-foreground mb-2">Resolved Today</p>
          <p className="text-2xl font-bold text-status-ok">{resolvedToday}</p>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-2">
        {(['all', 'critical', 'warning', 'active', 'resolved'] as const).map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`px-3 py-1.5 rounded-full text-sm font-medium transition-colors capitalize ${
              filter === f
                ? 'bg-primary text-primary-foreground'
                : 'bg-muted text-muted-foreground hover:bg-muted/80'
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      {/* Alerts Table */}
      <div className="bg-card border border-border rounded-lg overflow-hidden">
        <div className="px-6 py-4 border-b border-border flex items-center gap-2">
          <Filter size={18} />
          <h2 className="text-lg font-bold text-foreground">
            {filtered.length} Alert{filtered.length !== 1 ? 's' : ''}
          </h2>
        </div>

        <div className="divide-y divide-border overflow-x-auto">
          {filtered.length > 0 ? (
            filtered.map((alert) => (
              <div
                key={alert.id}
                className={`px-6 py-4 flex flex-col sm:flex-row sm:items-center gap-4 ${getSeverityColor(alert.severity)} ${
                  alert.resolved ? 'opacity-60' : ''
                }`}
              >
                <div className="flex-shrink-0">{getSeverityIcon(alert.severity)}</div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <div>
                      <p className="text-sm font-bold text-foreground">{alert.machine}</p>
                      <p className="text-xs text-muted-foreground">{alert.code}</p>
                    </div>
                    {alert.resolved && (
                      <span className="text-xs font-medium text-muted-foreground bg-muted px-2 py-1 rounded whitespace-nowrap">
                        Resolved
                      </span>
                    )}
                  </div>
                  <p className="text-sm text-muted-foreground mb-2">{alert.message}</p>
                  <p className="text-xs text-muted-foreground">
                    <strong>Recommendation:</strong> {alert.recommendation}
                  </p>
                </div>

                <div className="flex items-center gap-2 text-xs text-muted-foreground whitespace-nowrap">
                  <div className="text-right">
                    <p>{alert.timestamp}</p>
                  </div>
                  {!alert.resolved && (
                    <button 
                      onClick={() => handleResolve(alert.id)}
                      className="px-3 py-2 text-xs font-medium bg-primary text-primary-foreground rounded hover:bg-primary/90 transition-colors whitespace-nowrap"
                    >
                      Resolve
                    </button>
                  )}
                </div>
              </div>
            ))
          ) : (
            <div className="px-6 py-8 text-center">
              <p className="text-muted-foreground">No alerts matching the selected filter</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
