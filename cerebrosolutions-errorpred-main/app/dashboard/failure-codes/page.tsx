"use client";

import React, { useState, useEffect } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { fetchWithRefresh } from '../../lib/fetchWithRefresh'
import { Check, AlertCircle, ArrowLeft } from "lucide-react";

export default function FailureCodeForm() {
  const searchParams = useSearchParams();
  const router = useRouter();
  
  const alertId = searchParams.get('alertId');
  const machineName = searchParams.get('machineName');
  const ligneProduction = searchParams.get('ligneProduction');
  
  const isResolvingAlert = !!alertId;

  const [form, setForm] = useState({
    code: "",
    description: "",
    resolution: "",
  });
  
  const [existingCodes, setExistingCodes] = useState<Array<{ id: string; code: string; description: string }>>([]);
  const [selectedCodeId, setSelectedCodeId] = useState<string>("");
  const [mode, setMode] = useState<'select' | 'create'>('select');

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    if (isResolvingAlert) {
      fetchExistingCodes();
    }
  }, [isResolvingAlert]);

  const fetchExistingCodes = async () => {
    try {
      const res = await fetchWithRefresh('/api/failure-codes');
      if (res.ok) {
        const data = await res.json();
        setExistingCodes(Array.isArray(data) ? data : data.data || []);
      }
    } catch (err) {
      console.error('Erreur chargement codes:', err);
    }
  };

  const handleSubmit = async () => {
    if (!form.code || !form.resolution) {
      setMessage("Code and resolution are required.");
      return;
    }

    setLoading(true);
    setMessage("");

    try {
      const res = await fetchWithRefresh('/api/failure-codes', {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      });

      if (!res.ok) {
        const data = await res.json();
        setMessage(data?.message || "Server error");
        return;
      }

      const newCode = await res.json();

      if (isResolvingAlert && alertId) {
        await resolveAlert(newCode.id, form.resolution);
      } else {
        setMessage("✅ Code added successfully!");
        setForm({ code: "", description: "", resolution: "" });
      }
    } catch (err) {
      setMessage("Connection error");
    } finally {
      setLoading(false);
    }
  };

  const handleResolveWithExisting = async () => {
    if (!selectedCodeId) {
      setMessage("Please select a failure code.");
      return;
    }

    if (!form.resolution) {
      setMessage("Resolution description is required.");
      return;
    }

    setLoading(true);
    setMessage("");

    try {
      await resolveAlert(selectedCodeId, form.resolution);
    } catch (err) {
      setMessage("Connection error");
    } finally {
      setLoading(false);
    }
  };

  const resolveAlert = async (failureCodeId: string, descriptionResolution: string) => {
    try {
      const res = await fetchWithRefresh(`/api/alerts/${alertId}/resolve`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          failureType: failureCodeId,
          descriptionResolution,
        }),
      });

      if (!res.ok) {
        const data = await res.json();
        setMessage(data?.message || "Error resolving alert");
        return;
      }

      // ✅ Rester sur la même page, juste afficher le message de succès
      setMessage("✅ Alert resolved successfully!");
      setForm({ code: "", description: "", resolution: "" });
      setSelectedCodeId("");
    } catch (err) {
      setMessage("Error resolving alert");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-muted/30 p-4">
      <div className="w-full max-w-md bg-card border border-border rounded-2xl shadow-lg p-6 space-y-5">

        {isResolvingAlert && (
          <button
            onClick={() => router.push('/dashboard/technician')}
            className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowLeft size={16} />
            Back to alerts
          </button>
        )}

        <div>
          <h1 className="text-xl font-bold text-foreground">
            {isResolvingAlert ? 'Resolve Alert' : 'Add Failure Code'}
          </h1>
          <p className="text-sm text-muted-foreground">
            {isResolvingAlert 
              ? 'Select or create a failure code to resolve this alert'
              : 'Enter the failure and its resolution'
            }
          </p>
        </div>

        {isResolvingAlert && (
          <div className="p-3 bg-status-warning/10 border border-status-warning/20 rounded-lg">
            <div className="flex items-center gap-2 mb-1">
              <AlertCircle size={16} className="text-status-warning" />
              <span className="text-sm font-medium text-foreground">Alert Details</span>
            </div>
            <p className="text-xs text-muted-foreground">
              Machine: <span className="text-foreground font-medium">{machineName}</span>
            </p>
            <p className="text-xs text-muted-foreground">
              Line: <span className="text-foreground font-medium">{ligneProduction}</span>
            </p>
          </div>
        )}

        {isResolvingAlert && (
          <div className="flex gap-2">
            <button
              onClick={() => setMode('select')}
              className={`flex-1 py-2 px-3 rounded-lg text-sm font-medium transition-colors ${
                mode === 'select'
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-muted text-muted-foreground hover:bg-muted/80'
              }`}
            >
              Select Existing
            </button>
            <button
              onClick={() => setMode('create')}
              className={`flex-1 py-2 px-3 rounded-lg text-sm font-medium transition-colors ${
                mode === 'create'
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-muted text-muted-foreground hover:bg-muted/80'
              }`}
            >
              Create New
            </button>
          </div>
        )}

        {isResolvingAlert && mode === 'select' && (
          <>
            <div className="space-y-1">
              <label className="text-xs font-semibold text-muted-foreground uppercase">
                Select Failure Code *
              </label>
              <select
                value={selectedCodeId}
                onChange={(e) => setSelectedCodeId(e.target.value)}
                className="w-full px-3 py-2 border border-border rounded-lg bg-muted/50 text-sm focus:ring-1 focus:ring-primary outline-none"
              >
                <option value="">-- Select a code --</option>
                {existingCodes.map((code) => (
                  <option key={code.id} value={code.id}>
                    {code.code} - {code.description}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold text-muted-foreground uppercase">
                Resolution Description *
              </label>
              <textarea
                value={form.resolution}
                onChange={(e) => setForm({ ...form, resolution: e.target.value })}
                placeholder="Describe how you resolved the issue..."
                rows={3}
                className="w-full px-3 py-2 border border-border rounded-lg bg-muted/50 text-sm focus:ring-1 focus:ring-primary outline-none"
              />
            </div>

            {message && (
              <p className="text-xs text-center text-primary">{message}</p>
            )}

            <button
              onClick={handleResolveWithExisting}
              disabled={loading}
              className="w-full flex items-center justify-center gap-2 py-2.5 bg-status-ok text-white rounded-lg text-sm font-medium hover:opacity-90 disabled:opacity-50"
            >
              {loading ? (
                <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                <Check size={16} />
              )}
              Resolve Alert
            </button>
          </>
        )}

        {(!isResolvingAlert || mode === 'create') && (
          <>
            <div className="space-y-1">
              <label className="text-xs font-semibold text-muted-foreground uppercase">
                Failure Code *
              </label>
              <input
                type="text"
                value={form.code}
                onChange={(e) =>
                  setForm({ ...form, code: e.target.value.toUpperCase() })
                }
                placeholder="Ex: ERR01"
                className="w-full px-3 py-2 border border-border rounded-lg bg-muted/50 text-sm focus:ring-1 focus:ring-primary outline-none"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold text-muted-foreground uppercase">
                Description
              </label>
              <textarea
                value={form.description}
                onChange={(e) =>
                  setForm({ ...form, description: e.target.value })
                }
                placeholder="Describe the failure..."
                rows={2}
                className="w-full px-3 py-2 border border-border rounded-lg bg-muted/50 text-sm focus:ring-1 focus:ring-primary outline-none"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold text-muted-foreground uppercase">
                Resolution *
              </label>
              <textarea
                value={form.resolution}
                onChange={(e) =>
                  setForm({ ...form, resolution: e.target.value })
                }
                placeholder="How to resolve this failure..."
                rows={3}
                className="w-full px-3 py-2 border border-border rounded-lg bg-muted/50 text-sm focus:ring-1 focus:ring-primary outline-none"
              />
            </div>

            {message && (
              <p className="text-xs text-center text-primary">{message}</p>
            )}

            <button
              onClick={handleSubmit}
              disabled={loading}
              className={`w-full flex items-center justify-center gap-2 py-2.5 rounded-lg text-sm font-medium hover:opacity-90 disabled:opacity-50 ${
                isResolvingAlert 
                  ? 'bg-status-ok text-white' 
                  : 'bg-primary text-primary-foreground'
              }`}
            >
              {loading ? (
                <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                <Check size={16} />
              )}
              {isResolvingAlert ? 'Create & Resolve Alert' : 'Add Code'}
            </button>
          </>
        )}
      </div>
    </div>
  );
}