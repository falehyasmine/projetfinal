'use client'

import { useState, useEffect } from 'react'
import { X, CheckCircle, AlertTriangle, Wrench, FileText, Loader2 } from 'lucide-react'
import { fetchWithRefresh } from '@/app/lib/fetchWithRefresh'

interface FailureCode {
  id: string
  code: string
  description: string
  niveauCriticite?: string
}

interface ResolveAlertModalProps {
  alertId: string
  machineName: string
  ligneProduction: string
  isOpen: boolean
  onClose: () => void
  onResolved: () => void
}

export function ResolveAlertModal({
  alertId,
  machineName,
  ligneProduction,
  isOpen,
  onClose,
  onResolved,
}: ResolveAlertModalProps) {
  const [failureCodes, setFailureCodes] = useState<FailureCode[]>([])
  const [selectedFailureCode, setSelectedFailureCode] = useState<string>('')
  const [descriptionResolution, setDescriptionResolution] = useState('')
  const [loading, setLoading] = useState(false)
  const [loadingCodes, setLoadingCodes] = useState(true)
  const [error, setError] = useState<string | null>(null)

  // Charger les failure codes au montage
  useEffect(() => {
    if (isOpen) {
      fetchFailureCodes()
    }
  }, [isOpen])

  async function fetchFailureCodes() {
    setLoadingCodes(true)
    try {
      const res = await fetchWithRefresh('/api/failure-codes')
      if (res.ok) {
        const data = await res.json()
        setFailureCodes(Array.isArray(data) ? data : data.data || [])
      }
    } catch (err) {
      console.error('Erreur chargement failure codes:', err)
    } finally {
      setLoadingCodes(false)
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    
    if (!selectedFailureCode) {
      setError('Veuillez sélectionner un code de panne')
      return
    }
    
    if (!descriptionResolution.trim()) {
      setError('Veuillez saisir une description de la résolution')
      return
    }

    setLoading(true)
    setError(null)

    try {
      const res = await fetchWithRefresh(`/api/alerts/${alertId}/resolve`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          failureType: selectedFailureCode,
          descriptionResolution: descriptionResolution.trim(),
        }),
      })

      if (!res.ok) {
        throw new Error(`Erreur ${res.status}`)
      }

      onResolved()
      onClose()
      
      // Reset form
      setSelectedFailureCode('')
      setDescriptionResolution('')
    } catch (err) {
      console.error('Erreur résolution:', err)
      setError(err instanceof Error ? err.message : 'Erreur lors de la résolution')
    } finally {
      setLoading(false)
    }
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={onClose}
      />
      
      {/* Modal */}
      <div className="relative bg-card border border-border rounded-xl shadow-2xl w-full max-w-lg mx-4 overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-border bg-muted/30">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-status-ok/20 flex items-center justify-center">
              <CheckCircle className="w-5 h-5 text-status-ok" />
            </div>
            <div>
              <h2 className="text-lg font-semibold text-foreground">Résoudre l'Alerte</h2>
              <p className="text-sm text-muted-foreground">{machineName} • {ligneProduction}</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-muted rounded-lg transition-colors"
          >
            <X size={20} className="text-muted-foreground" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-5">
          {/* Failure Code Selection */}
          <div>
            <label className="flex items-center gap-2 text-sm font-medium text-foreground mb-2">
              <Wrench size={16} />
              Code de Panne *
            </label>
            {loadingCodes ? (
              <div className="flex items-center justify-center py-4">
                <Loader2 className="w-5 h-5 animate-spin text-muted-foreground" />
                <span className="ml-2 text-sm text-muted-foreground">Chargement des codes...</span>
              </div>
            ) : (
              <select
                value={selectedFailureCode}
                onChange={(e) => setSelectedFailureCode(e.target.value)}
                className="w-full px-4 py-3 bg-background border border-border rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary"
                required
              >
                <option value="">Sélectionner un code de panne</option>
                {failureCodes.map((fc) => (
                  <option key={fc.id} value={fc.id}>
                    {fc.code} - {fc.description}
                  </option>
                ))}
              </select>
            )}
            {selectedFailureCode && (
              <p className="mt-2 text-xs text-muted-foreground">
                {failureCodes.find(fc => fc.id === selectedFailureCode)?.description}
              </p>
            )}
          </div>

          {/* Description Resolution */}
          <div>
            <label className="flex items-center gap-2 text-sm font-medium text-foreground mb-2">
              <FileText size={16} />
              Description de la Résolution *
            </label>
            <textarea
              value={descriptionResolution}
              onChange={(e) => setDescriptionResolution(e.target.value)}
              placeholder="Décrivez les actions effectuées pour résoudre le problème..."
              rows={4}
              className="w-full px-4 py-3 bg-background border border-border rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary resize-none"
              required
            />
          </div>

          {/* Error Message */}
          {error && (
            <div className="flex items-center gap-2 p-3 bg-status-critical/10 border border-status-critical/20 rounded-lg">
              <AlertTriangle size={16} className="text-status-critical" />
              <span className="text-sm text-status-critical">{error}</span>
            </div>
          )}

          {/* Actions */}
          <div className="flex items-center gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-4 py-3 bg-muted text-muted-foreground rounded-lg hover:bg-muted/80 transition-colors font-medium"
            >
              Annuler
            </button>
            <button
              type="submit"
              disabled={loading || !selectedFailureCode || !descriptionResolution.trim()}
              className="flex-1 flex items-center justify-center gap-2 px-4 py-3 bg-status-ok text-white rounded-lg hover:bg-status-ok/90 transition-colors font-medium disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? (
                <>
                  <Loader2 size={18} className="animate-spin" />
                  Résolution...
                </>
              ) : (
                <>
                  <CheckCircle size={18} />
                  Résoudre
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
