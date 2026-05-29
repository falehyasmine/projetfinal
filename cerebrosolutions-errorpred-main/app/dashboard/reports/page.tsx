'use client'

import { FileText, Download, Loader2, RefreshCw } from 'lucide-react'
import { useState, useEffect, useMemo } from 'react'
import jsPDF from 'jspdf'
import autoTable from 'jspdf-autotable'

interface Report {
  id: string
  name: string
  type: 'daily' | 'weekly' | 'monthly' | 'custom'
  status: 'ready' | 'generating' | 'scheduled'
  generatedDate: string
  nextGeneration?: string
  size: string
  data?: any
}

interface Alert {
  id: string
  machineName: string
  ligneProduction: string
  priority: string
  statut: string
  createdAt: string
  resolvedAt?: string
  failureCode?: string
  failureCodeId?: string | null
  technicienNom?: string
  technicien?: {
    nom: string
    prenom: string
  } | null
}

interface KPIs {
  mtta: number
  mttr: number
  mtbf: number
  availability: number
  totalAlertes: number
}

interface FailureCode {
  id: string
  code: string
  description: string
}

// Types de filtres pour les rapports
type ReportFilterType = 'all' | 'machine' | 'ligne' | 'technicien' | 'failureType' | 'periode'

const normalizeText = (value?: string | null) =>
  (value ?? '').toLowerCase().replace(/[_\s-]+/g, '')

const normalizeMachineName = (value?: string | null) =>
  (value ?? '')
    .toLowerCase()
    .trim()
    .replace(/[_\s-]+/g, '')
    .replace(/^machine0*/, 'm')
    .replace(/(\D)0+(\d)/g, '$1$2')

export default function ReportsPage() {
  const [reports, setReports] = useState<Report[]>([])
  const [selectedReport, setSelectedReport] = useState<Report | null>(null)
  const [loading, setLoading] = useState(true)
  const [generating, setGenerating] = useState(false)
  const [alerts, setAlerts] = useState<Alert[]>([])
  const [kpis, setKpis] = useState<KPIs | null>(null)
  
  // Filtres pour les rapports
  const [filterType] = useState<ReportFilterType>('all')
  const [selectedMachine] = useState<string>('')
  const [selectedLigne] = useState<string>('')
  const [selectedTechnicien] = useState<string>('')
  const [selectedFailureCode] = useState<string>('')
  const [dateDebut] = useState<string>('')
  const [dateFin] = useState<string>('')
  
  // Données pour les filtres
  const [failureCodes] = useState<FailureCode[]>([])

  useEffect(() => {
    fetchData()
  }, [])

  const failureCodeById = useMemo(() => {
    return new Map(failureCodes.map(code => [code.id, code.code]))
  }, [failureCodes])

  const getTechnicienNom = (alert: Alert) =>
    alert.technicienNom || (alert.technicien ? `${alert.technicien.prenom} ${alert.technicien.nom}` : '')

  // Filtrer les alertes selon les critères sélectionnés
  const filteredAlerts = useMemo(() => {
    let filtered = [...alerts]
    
    if (filterType === 'machine' && selectedMachine) {
      const target = normalizeMachineName(selectedMachine)
      const fallbackTarget = normalizeText(selectedMachine)
      filtered = filtered.filter(a => {
        const name = a.machineName || ''
        const normalized = normalizeMachineName(name)
        const fallback = normalizeText(name)

        if (normalized && normalized === target) return true
        if (fallback && fallback === fallbackTarget) return true

        if (normalized && target) {
          if (normalized.startsWith(target) || target.startsWith(normalized)) return true
        }

        if (fallback && fallbackTarget) {
          if (fallback.includes(fallbackTarget) || fallbackTarget.includes(fallback)) return true
        }

        return false
      })
    }
    
    if (filterType === 'ligne' && selectedLigne) {
      const target = normalizeText(selectedLigne)
      filtered = filtered.filter(a => normalizeText(a.ligneProduction) === target)
    }
    
    if (filterType === 'technicien' && selectedTechnicien) {
      const target = normalizeText(selectedTechnicien)
      filtered = filtered.filter(a => normalizeText(getTechnicienNom(a)) === target)
    }
    
    if (filterType === 'failureType' && selectedFailureCode) {
      const target = normalizeText(selectedFailureCode)
      filtered = filtered.filter(a => {
        const code = a.failureCode || (a.failureCodeId ? failureCodeById.get(a.failureCodeId) : '') || ''
        return normalizeText(code) === target
      })
    }
    
    if (filterType === 'periode') {
      if (dateDebut) {
        filtered = filtered.filter(a => new Date(a.createdAt) >= new Date(dateDebut))
      }
      if (dateFin) {
        filtered = filtered.filter(a => new Date(a.createdAt) <= new Date(dateFin + 'T23:59:59'))
      }
    }
    
    return filtered
  }, [alerts, filterType, selectedMachine, selectedLigne, selectedTechnicien, selectedFailureCode, dateDebut, dateFin])

  // Régénérer les rapports quand les filtres changent
  useEffect(() => {
    if (alerts.length === 0) {
      setReports([])
      setSelectedReport(null)
      return
    }

    const now = new Date()
    const generatedReports = generateReportsFromData(filteredAlerts, kpis, now)
    setReports(generatedReports)
    setSelectedReport(prev => {
      if (!generatedReports.length) return null
      if (!prev) return generatedReports[0]
      const match = generatedReports.find(r => r.id === prev.id)
      return match ?? generatedReports[0]
    })
  }, [alerts.length, filteredAlerts, kpis])

  // Recharger les KPIs selon le filtre actif
  useEffect(() => {
    const machineName = filterType === 'machine' && selectedMachine ? selectedMachine : undefined
    fetchKpis(machineName)
  }, [filterType, selectedMachine])

  async function fetchData() {
    setLoading(true)
    try {
      // Fetch alerts
      const alertsRes = await fetch('/api/alerts', { credentials: 'include' })
      let alertsData: Alert[] = []
      if (alertsRes.ok) {
        alertsData = await alertsRes.json()
        setAlerts(alertsData)
      }

      // Fetch KPIs based on current filter
      const machineName = filterType === 'machine' && selectedMachine ? selectedMachine : undefined
      await fetchKpis(machineName)
    } catch (error) {
      console.error('Error fetching data:', error)
    } finally {
      setLoading(false)
    }
  }

  async function fetchKpis(machineName?: string) {
    try {
      const query = machineName ? `?machineName=${encodeURIComponent(machineName)}` : ''
      const kpisRes = await fetch(`/api/alerts/kpis${query}`, { credentials: 'include' })
      if (kpisRes.ok) {
        const data = await kpisRes.json()
        setKpis(data)
        return data as KPIs
      }
      setKpis(null)
    } catch (error) {
      console.error('Error fetching KPIs:', error)
      setKpis(null)
    }
    return null
  }

  function generateReportsFromData(alertsData: Alert[], kpisData: KPIs | null, now: Date): Report[] {
    const today = now.toISOString().split('T')[0]
    const yesterday = new Date(now.getTime() - 24 * 60 * 60 * 1000).toISOString().split('T')[0]
    const lastWeek = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0]
    const lastMonth = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0]

    // Daily alerts
    const todayAlerts = alertsData.filter(a => a.createdAt.startsWith(today))
    const yesterdayAlerts = alertsData.filter(a => a.createdAt.startsWith(yesterday))
    
    // Weekly alerts
    const weeklyAlerts = alertsData.filter(a => new Date(a.createdAt) >= new Date(lastWeek))
    
    // Monthly alerts
    const monthlyAlerts = alertsData.filter(a => new Date(a.createdAt) >= new Date(lastMonth))

    // Calculate stats
    const resolvedToday = todayAlerts.filter(a => a.statut === 'RESOLUE').length
    const criticalToday = todayAlerts.filter(a => a.priority === 'CRITIQUE').length
    const resolvedWeekly = weeklyAlerts.filter(a => a.statut === 'RESOLUE').length
    const resolvedMonthly = monthlyAlerts.filter(a => a.statut === 'RESOLUE').length

    return [
      {
        id: 'RPT-DAILY-' + today.replace(/-/g, ''),
        name: 'Daily Operations Summary',
        type: 'daily',
        status: 'ready',
        generatedDate: now.toLocaleString('en-GB'),
        nextGeneration: new Date(now.getTime() + 24 * 60 * 60 * 1000).toLocaleString('en-GB'),
        size: `${(0.5 + todayAlerts.length * 0.1).toFixed(1)} MB`,
        data: {
          totalAlerts: todayAlerts.length,
          resolved: resolvedToday,
          critical: criticalToday,
          alerts: todayAlerts,
          kpis: kpisData
        }
      },
      {
        id: 'RPT-WEEKLY-' + lastWeek.replace(/-/g, ''),
        name: 'Weekly Performance Analysis',
        type: 'weekly',
        status: 'ready',
        generatedDate: now.toLocaleString('en-GB'),
        nextGeneration: new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000).toLocaleString('en-GB'),
        size: `${(1.5 + weeklyAlerts.length * 0.1).toFixed(1)} MB`,
        data: {
          totalAlerts: weeklyAlerts.length,
          resolved: resolvedWeekly,
          critical: weeklyAlerts.filter(a => a.priority === 'CRITIQUE').length,
          alerts: weeklyAlerts,
          kpis: kpisData
        }
      },
      {
        id: 'RPT-MONTHLY-' + lastMonth.replace(/-/g, ''),
        name: 'Monthly Performance Report',
        type: 'monthly',
        status: 'ready',
        generatedDate: now.toLocaleString('en-GB'),
        nextGeneration: new Date(now.getTime() + 30 * 24 * 60 * 60 * 1000).toLocaleString('en-GB'),
        size: `${(3.0 + monthlyAlerts.length * 0.1).toFixed(1)} MB`,
        data: {
          totalAlerts: monthlyAlerts.length,
          resolved: resolvedMonthly,
          critical: monthlyAlerts.filter(a => a.priority === 'CRITIQUE').length,
          alerts: monthlyAlerts,
          kpis: kpisData
        }
      },
      {
        id: 'RPT-KPI-' + today.replace(/-/g, ''),
        name: 'KPI Performance Report',
        type: 'custom',
        status: kpisData ? 'ready' : 'scheduled',
        generatedDate: now.toLocaleString('en-GB'),
        size: '1.2 MB',
        data: {
          kpis: kpisData,
          alerts: alertsData
        }
      },
      {
        id: 'RPT-MAINT-' + today.replace(/-/g, ''),
        name: 'Maintenance Schedule Report',
        type: 'weekly',
        status: 'ready',
        generatedDate: now.toLocaleString('en-GB'),
        nextGeneration: new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000).toLocaleString('en-GB'),
        size: `${(0.8 + alertsData.filter(a => a.statut === 'INTERVENTION' || a.statut === 'EN_COURS').length * 0.2).toFixed(1)} MB`,
        data: {
          interventions: alertsData.filter(a => a.statut === 'INTERVENTION' || a.statut === 'EN_COURS'),
          scheduled: alertsData.filter(a => a.statut === 'DECLENCHEE' || a.statut === 'ACQUITTEE'),
          kpis: kpisData
        }
      }
    ]
  }

  const downloadCSV = (report: Report) => {
    try {
      let csvContent = ''
      
      // Header info
      csvContent += `Report Name,${report.name}\n`
      csvContent += `Report ID,${report.id}\n`
      csvContent += `Type,${report.type}\n`
      csvContent += `Generated,${report.generatedDate}\n`
      csvContent += '\n'
      
      // KPIs section
      if (report.data?.kpis) {
        csvContent += 'KEY PERFORMANCE INDICATORS\n'
        csvContent += 'Metric,Value\n'
        csvContent += `MTTA (Min),${report.data.kpis.mtta?.toFixed(1) || 'N/A'}\n`
        csvContent += `MTTR (Min),${report.data.kpis.mttr?.toFixed(1) || 'N/A'}\n`
        csvContent += `MTBF (Min),${report.data.kpis.mtbf?.toFixed(1) || 'N/A'}\n`
        csvContent += `Availability,${report.data.kpis.availability?.toFixed(1) || 'N/A'}%\n`
        csvContent += `Total Alerts,${report.data.kpis.totalAlertes || 'N/A'}\n`
        csvContent += '\n'
      }
      
      // Summary stats
      if (report.data?.totalAlerts !== undefined) {
        csvContent += 'SUMMARY STATISTICS\n'
        csvContent += 'Metric,Value\n'
        csvContent += `Total Alerts,${report.data.totalAlerts}\n`
        csvContent += `Resolved,${report.data.resolved || 0}\n`
        csvContent += `Critical,${report.data.critical || 0}\n`
        const resolutionRate = report.data.totalAlerts > 0 
          ? ((report.data.resolved / report.data.totalAlerts) * 100).toFixed(1) + '%'
          : 'N/A'
        csvContent += `Resolution Rate,${resolutionRate}\n`
        csvContent += '\n'
      }
      
      // Alerts details
      if (report.data?.alerts && report.data.alerts.length > 0) {
        csvContent += 'ALERTS DETAILS\n'
        csvContent += 'Machine,Line,Priority,Status,Date\n'
        report.data.alerts.forEach((a: Alert) => {
          const date = new Date(a.createdAt).toLocaleString('en-GB')
          csvContent += `${a.machineName},${a.ligneProduction},${a.priority},${a.statut},${date}\n`
        })
      }
      
      // Create and download file
      const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' })
      const link = document.createElement('a')
      const url = URL.createObjectURL(blob)
      link.setAttribute('href', url)
      link.setAttribute('download', `${report.id}.csv`)
      link.style.visibility = 'hidden'
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)
    } catch (error) {
      console.error('Error generating CSV:', error)
      alert('Error generating CSV report')
    }
  }

  const downloadReport = (report: Report) => {
    setGenerating(true)
    
    try {
      const doc = new jsPDF()
      const pageWidth = doc.internal.pageSize.getWidth()
      
      // Title
      doc.setFontSize(20)
      doc.setTextColor(33, 33, 33)
      doc.text(report.name, pageWidth / 2, 20, { align: 'center' })
      
      // Report info
      doc.setFontSize(10)
      doc.setTextColor(100, 100, 100)
      doc.text(`Report ID: ${report.id}`, 14, 35)
      doc.text(`Generated: ${report.generatedDate}`, 14, 42)
      doc.text(`Type: ${report.type.charAt(0).toUpperCase() + report.type.slice(1)}`, 14, 49)
      
      // KPIs section if available
      if (report.data?.kpis) {
        doc.setFontSize(14)
        doc.setTextColor(33, 33, 33)
        doc.text('Key Performance Indicators', 14, 65)
        
        const kpiData = [
          ['MTTA (Min)', report.data.kpis.mtta?.toFixed(1) || 'N/A'],
          ['MTTR (Min)', report.data.kpis.mttr?.toFixed(1) || 'N/A'],
          ['MTBF (Min)', report.data.kpis.mtbf?.toFixed(1) || 'N/A'],
          ['Availability', `${report.data.kpis.availability?.toFixed(1) || 'N/A'}%`],
          ['Total Alerts', report.data.kpis.totalAlertes?.toString() || 'N/A']
        ]
        
        autoTable(doc, {
          startY: 70,
          head: [['Metric', 'Value']],
          body: kpiData,
          theme: 'striped',
          headStyles: { fillColor: [59, 130, 246] },
          margin: { left: 14, right: 14 }
        })
      }
      
      // Summary stats
      if (report.data?.totalAlerts !== undefined) {
        const summaryY = (doc as any).lastAutoTable?.finalY + 15 || 100
        doc.setFontSize(14)
        doc.setTextColor(33, 33, 33)
        doc.text('Summary Statistics', 14, summaryY)
        
        const summaryData = [
          ['Total Alerts', report.data.totalAlerts.toString()],
          ['Resolved', report.data.resolved?.toString() || '0'],
          ['Critical', report.data.critical?.toString() || '0'],
          ['Resolution Rate', report.data.totalAlerts > 0 
            ? `${((report.data.resolved / report.data.totalAlerts) * 100).toFixed(1)}%` 
            : 'N/A']
        ]
        
        autoTable(doc, {
          startY: summaryY + 5,
          head: [['Metric', 'Value']],
          body: summaryData,
          theme: 'striped',
          headStyles: { fillColor: [34, 197, 94] },
          margin: { left: 14, right: 14 }
        })
      }
      
      // Alerts table if available
      if (report.data?.alerts && report.data.alerts.length > 0) {
        const alertsY = (doc as any).lastAutoTable?.finalY + 15 || 150
        doc.setFontSize(14)
        doc.setTextColor(33, 33, 33)
        doc.text('Alerts Details', 14, alertsY)
        
        const alertRows = report.data.alerts.slice(0, 20).map((a: Alert) => [
          a.machineName,
          a.ligneProduction,
          a.priority,
          a.statut,
          new Date(a.createdAt).toLocaleString('en-GB')
        ])
        
        autoTable(doc, {
          startY: alertsY + 5,
          head: [['Machine', 'Line', 'Priority', 'Status', 'Date']],
          body: alertRows,
          theme: 'striped',
          headStyles: { fillColor: [239, 68, 68] },
          margin: { left: 14, right: 14 },
          styles: { fontSize: 8 }
        })
        
        if (report.data.alerts.length > 20) {
          const noteY = (doc as any).lastAutoTable?.finalY + 10
          doc.setFontSize(9)
          doc.setTextColor(100, 100, 100)
          doc.text(`... and ${report.data.alerts.length - 20} more alerts`, 14, noteY)
        }
      }
      
      // Footer
      const pageCount = doc.getNumberOfPages()
      for (let i = 1; i <= pageCount; i++) {
        doc.setPage(i)
        doc.setFontSize(8)
        doc.setTextColor(150, 150, 150)
        doc.text(
          `Page ${i} of ${pageCount} - Generated by Andon System`,
          pageWidth / 2,
          doc.internal.pageSize.getHeight() - 10,
          { align: 'center' }
        )
      }
      
      // Save
      doc.save(`${report.id}.pdf`)
    } catch (error) {
      console.error('Error generating PDF:', error)
      alert('Error generating PDF report')
    } finally {
      setGenerating(false)
    }
  }

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'daily':
        return 'bg-blue-500/10 text-blue-600 border border-blue-200/30'
      case 'weekly':
        return 'bg-purple-500/10 text-purple-600 border border-purple-200/30'
      case 'monthly':
        return 'bg-green-500/10 text-green-600 border border-green-200/30'
      default:
        return 'bg-orange-500/10 text-orange-600 border border-orange-200/30'
    }
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'ready':
        return { bg: 'bg-status-ok/20', text: 'text-status-ok', label: 'Ready' }
      case 'generating':
        return { bg: 'bg-status-warning/20', text: 'text-status-warning', label: 'Generating...' }
      case 'scheduled':
        return { bg: 'bg-muted', text: 'text-muted-foreground', label: 'Scheduled' }
      default:
        return { bg: 'bg-muted', text: 'text-muted-foreground', label: 'Unknown' }
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Reports</h1>
          <p className="text-muted-foreground mt-1">Generate and download factory performance reports</p>
        </div>
        <div className="flex gap-2">
          <button 
            onClick={fetchData}
            className="flex items-center gap-2 px-4 py-2 bg-muted text-foreground rounded-lg hover:bg-muted/80 transition-colors"
          >
            <RefreshCw size={18} />
            <span>Refresh</span>
          </button>
        </div>
      </div>


      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-card border border-border rounded-lg p-4">
          <p className="text-sm text-muted-foreground">Total Reports</p>
          <p className="text-2xl font-bold text-foreground">{reports.length}</p>
        </div>
        <div className="bg-card border border-border rounded-lg p-4">
          <p className="text-sm text-muted-foreground">Ready to Download</p>
          <p className="text-2xl font-bold text-status-ok">{reports.filter(r => r.status === 'ready').length}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Reports List */}
        <div className="lg:col-span-1">
          <div className="bg-card border border-border rounded-lg overflow-hidden">
            <div className="px-4 py-3 border-b border-border bg-muted">
              <h3 className="text-sm font-semibold text-foreground">Available Reports</h3>
            </div>

            <div className="divide-y divide-border max-h-96 overflow-y-auto">
              {reports.map((report) => (
                <button
                  key={report.id}
                  onClick={() => setSelectedReport(report)}
                  className={`w-full px-4 py-3 text-left transition-colors hover:bg-muted ${
                    selectedReport?.id === report.id ? 'bg-primary/10 border-l-4 border-primary' : ''
                  }`}
                >
                  <div className="flex items-start justify-between mb-1">
                    <p className="text-sm font-semibold text-foreground">{report.name}</p>
                    <span className={`text-xs px-2 py-0.5 rounded ${getTypeColor(report.type)} capitalize`}>
                      {report.type}
                    </span>
                  </div>
                  <p className="text-xs text-muted-foreground">{report.id}</p>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Report Details */}
        <div className="lg:col-span-2 space-y-4">
          {selectedReport && (
            <>
              {/* Header Card */}
              <div className="bg-card border border-border rounded-lg p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-start gap-3 flex-1">
                    <FileText className="w-8 h-8 text-primary mt-1" />
                    <div>
                      <h2 className="text-2xl font-bold text-foreground">{selectedReport.name}</h2>
                      <p className="text-sm text-muted-foreground">{selectedReport.id}</p>
                    </div>
                  </div>
                  <div className={`text-xs px-3 py-1 rounded-full font-semibold ${getStatusBadge(selectedReport.status)?.bg} ${getStatusBadge(selectedReport.status)?.text}`}>
                    {getStatusBadge(selectedReport.status)?.label}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 mb-6">
                  <div className="bg-muted rounded-lg p-3">
                    <p className="text-xs text-muted-foreground mb-1">Generated Date</p>
                    <p className="text-sm font-semibold text-foreground">{selectedReport.generatedDate}</p>
                  </div>
                  <div className="bg-muted rounded-lg p-3">
                    <p className="text-xs text-muted-foreground mb-1">File Size</p>
                    <p className="text-sm font-semibold text-foreground">{selectedReport.size}</p>
                  </div>
                  {selectedReport.nextGeneration && (
                    <div className="bg-muted rounded-lg p-3 col-span-2">
                      <p className="text-xs text-muted-foreground mb-1">Next Generation</p>
                      <p className="text-sm font-semibold text-foreground">{selectedReport.nextGeneration}</p>
                    </div>
                  )}
                </div>

                <div className="flex gap-3">
                  <button 
                    onClick={() => downloadReport(selectedReport)}
                    disabled={generating || selectedReport.status !== 'ready'}
                    className="flex-1 px-4 py-2 bg-red-600 text-white rounded-lg font-medium hover:bg-red-700 transition-colors flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {generating ? (
                      <>
                        <Loader2 size={18} className="animate-spin" />
                        Generating...
                      </>
                    ) : (
                      <>
                        <Download size={18} />
                        Download PDF
                      </>
                    )}
                  </button>
                  <button 
                    onClick={() => downloadCSV(selectedReport)}
                    disabled={selectedReport.status !== 'ready'}
                    className="flex-1 px-4 py-2 bg-green-600 text-white rounded-lg font-medium hover:bg-green-700 transition-colors flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <Download size={18} />
                    Download CSV
                  </button>
                </div>
              </div>

              {/* Report Preview */}
              <div className="bg-card border border-border rounded-lg p-6">
                <h3 className="text-lg font-bold text-foreground mb-4">Report Preview</h3>
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Total Alerts:</span>
                    <span className="font-semibold text-foreground">{selectedReport.data?.totalAlerts ?? selectedReport.data?.alerts?.length ?? '—'}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Resolved:</span>
                    <span className="font-semibold text-status-ok">{selectedReport.data?.resolved ?? '—'}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Critical:</span>
                    <span className="font-semibold text-status-critical">{selectedReport.data?.critical ?? '—'}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Format:</span>
                    <span className="font-semibold text-foreground">PDF</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Data Period:</span>
                    <span className="font-semibold text-foreground">
                      {selectedReport.type === 'daily' ? 'Last 24 Hours' : 
                       selectedReport.type === 'weekly' ? 'Last 7 Days' : 
                       selectedReport.type === 'monthly' ? 'Last 30 Days' : 'Custom'}
                    </span>
                  </div>
                  {selectedReport.data?.kpis && (
                    <>
                      <div className="border-t border-border pt-3 mt-3">
                        <p className="text-xs text-muted-foreground mb-2">KPIs Included:</p>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">MTTA:</span>
                        <span className="font-semibold text-foreground">{selectedReport.data.kpis.mtta?.toFixed(1) ?? '—'} min</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">MTTR:</span>
                        <span className="font-semibold text-foreground">{selectedReport.data.kpis.mttr?.toFixed(1) ?? '—'} min</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Availability:</span>
                        <span className="font-semibold text-status-ok">{selectedReport.data.kpis.availability?.toFixed(1) ?? '—'}%</span>
                      </div>
                    </>
                  )}
                </div>
              </div>
            </>
          )}
        </div>
      </div>

      {/* All Reports Table */}
      <div className="bg-card border border-border rounded-lg overflow-hidden">
        <div className="px-6 py-4 border-b border-border flex items-center justify-between">
          <h2 className="text-lg font-bold text-foreground">All Reports</h2>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-muted border-b border-border">
              <tr>
                <th className="px-6 py-3 text-left font-semibold text-foreground">Report Name</th>
                <th className="px-6 py-3 text-left font-semibold text-foreground">Type</th>
                <th className="px-6 py-3 text-left font-semibold text-foreground">Generated</th>
                <th className="px-6 py-3 text-center font-semibold text-foreground">Status</th>
                <th className="px-6 py-3 text-center font-semibold text-foreground">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {reports.map((report) => {
                const status = getStatusBadge(report.status)
                return (
                  <tr key={report.id} className="hover:bg-muted transition-colors">
                    <td className="px-6 py-3">
                      <div className="font-medium text-foreground">{report.name}</div>
                      <div className="text-xs text-muted-foreground">{report.id}</div>
                    </td>
                    <td className="px-6 py-3">
                      <span className={`text-xs px-2 py-1 rounded ${getTypeColor(report.type)} capitalize`}>
                        {report.type}
                      </span>
                    </td>
                    <td className="px-6 py-3 text-muted-foreground">{report.generatedDate}</td>
                    <td className="px-6 py-3 text-center">
                      <span className={`text-xs px-2 py-1 rounded-full font-semibold ${status?.bg} ${status?.text}`}>
                        {status?.label}
                      </span>
                    </td>
                    <td className="px-6 py-3 text-center">
                      {report.status === 'ready' && (
                        <button 
                          onClick={() => downloadReport(report)}
                          className="p-2 hover:bg-primary/10 rounded-lg transition-colors text-primary"
                          title="Download PDF"
                        >
                          <Download size={16} />
                        </button>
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
