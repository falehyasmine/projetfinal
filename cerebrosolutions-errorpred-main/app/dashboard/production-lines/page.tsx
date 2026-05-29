"use client";

import React, { useEffect, useState } from 'react';
import { fetchWithRefresh } from '../../lib/fetchWithRefresh';

type ProductionLine = {
  id: string;
  nom: string;
  isActive: boolean;
  [key: string]: any;
};

const COLORS = ['#16a34a', '#2563eb', '#9333ea', '#dc2626', '#ea580c', '#0891b2', '#7c3aed', '#059669'];
const colorMap: Record<string, string> = {};

function getColor(name: string): string {
  if (!colorMap[name]) {
    const idx = Object.keys(colorMap).length % COLORS.length;
    colorMap[name] = COLORS[idx];
  }
  return colorMap[name];
}

function getInitials(name: string): string {
  return name.split(' ').map(w => w[0]).join('').toUpperCase().slice(0, 2);
}

type View = 'list' | 'add';

const ProductionLinesPage = () => {
  const [view, setView] = useState<View>('list');
  const [lines, setLines] = useState<ProductionLine[]>([]);
  const [newLine, setNewLine] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('all');
  const [toast, setToast] = useState('');

  useEffect(() => { fetchLines(); }, []);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(''), 2500);
    return () => clearTimeout(t);
  }, [toast]);

  async function fetchLines() {
    setLoading(true);
    setError('');
    try {
      const res = await fetchWithRefresh('/api/production-lines');
      if (res.ok) {
        const data = await res.json();
        setLines(data.map((item: any) => ({
          id: item.id,
          nom: item.nom,
          isActive: item.isActive,
          ...item,
        })));
      } else {
        let msg = `Erreur lors du chargement (status: ${res.status})`;
        try {
          const bodyText = await res.text();
          const err = JSON.parse(bodyText);
          if (err?.message) msg += `: ${err.message}`;
        } catch {}
        setError(msg);
      }
    } catch (e: any) {
      setError('Erreur réseau: ' + (e?.message || e));
    } finally {
      setLoading(false);
    }
  }

  const handleAdd = async () => {
    const name = newLine.trim();
    if (!name) return;
    if (lines.some(l => l.nom.toLowerCase() === name.toLowerCase())) {
      setError(`La ligne "${name}" existe déjà.`);
      return;
    }
    setLoading(true);
    setError('');
    try {
      const res = await fetchWithRefresh('/api/production-lines', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ nom: name, isActive: true }),
      });
      if (res.ok) {
        await fetchLines();
        setNewLine('');
        setView('list');
        setToast(`Ligne "${name}" ajoutée avec succès`);
      } else {
        setError("Erreur lors de l'ajout");
      }
    } catch {
      setError('Erreur réseau');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: string, nom: string) => {
    setLoading(true);
    setError('');
    try {
      const res = await fetchWithRefresh(`/api/production-lines?id=${encodeURIComponent(id)}`, {
        method: 'DELETE',
      });

      if (res.ok) {
        await fetchLines();
        setToast(`Ligne "${nom}" supprimée`);
      } else {
        setError('Erreur lors de la suppression');
      }
    } catch {
      setError('Erreur lors de la suppression');
    } finally {
      setLoading(false);
    }
  };

  // ---
  const activeCount = lines.filter(l => l.isActive).length;
  const inactiveCount = lines.length - activeCount;

  const filtered = lines.filter(l => {
    const matchSearch = l.nom.toLowerCase().includes(search.toLowerCase());
    const matchFilter = filter === 'all' ? true : filter === 'active' ? l.isActive : !l.isActive;
    return matchSearch && matchFilter;
  });

  const card: React.CSSProperties = {
    background: '#ffffff',
    border: '1px solid #e5e7eb',
    borderRadius: 12,
    padding: '20px 24px',
  };

  // ─────────────────────────────────────────────────────────────
  // ADD VIEW
  // ─────────────────────────────────────────────────────────────
  if (view === 'add') {
    return (
      <div style={{ background: '#f9fafb', minHeight: '100vh', fontFamily: 'inherit' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto', padding: '2rem' }}>

          {/* Header */}
          <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 32 }}>
            <div>
              <h1 style={{ fontSize: 22, fontWeight: 700, color: '#111827', margin: 0 }}>
                New Production Line
              </h1>
              <p style={{ fontSize: 13, color: '#6b7280', marginTop: 4, margin: '4px 0 0' }}>
                Fill in the information below to add a new production line
              </p>
            </div>
            <button
              onClick={() => { setView('list'); setNewLine(''); setError(''); }}
              style={{ height: 38, padding: '0 18px', border: '1px solid #e5e7eb', borderRadius: 8, background: '#fff', fontSize: 14, fontWeight: 500, color: '#374151', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 6 }}
            >
              ← Cancel
            </button>
          </div>

          {/* Form card */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24, alignItems: 'start' }}>

            {/* Left — main form */}
            <div style={card}>
              <h2 style={{ fontSize: 15, fontWeight: 600, color: '#111827', margin: '0 0 20px' }}>
                Line Information
              </h2>

              {error && (
                <div style={{ padding: '10px 14px', background: '#fef2f2', border: '1px solid #fecaca', borderRadius: 8, fontSize: 13, color: '#dc2626', marginBottom: 20, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  {error}
                  <button onClick={() => setError('')} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#dc2626', fontSize: 16 }}>✕</button>
                </div>
              )}

              <div style={{ marginBottom: 20 }}>
                <label style={{ display: 'block', fontSize: 13, fontWeight: 500, color: '#374151', marginBottom: 6 }}>
                  Line name <span style={{ color: '#dc2626' }}>*</span>
                </label>
                <input
                  type="text"
                  value={newLine}
                  onChange={e => { setNewLine(e.target.value); setError(''); }}
                  onKeyDown={e => e.key === 'Enter' && handleAdd()}
                  placeholder="ex: Ligne A, Assemblage 3…"
                  autoFocus
                  style={{ width: '100%', height: 42, padding: '0 14px', border: '1px solid #d1d5db', borderRadius: 8, fontSize: 14, outline: 'none', boxSizing: 'border-box', color: '#111827', background: '#fff' }}
                />
                <p style={{ fontSize: 12, color: '#9ca3af', marginTop: 6 }}>
                  Give a clear and unique name to identify this production line.
                </p>
              </div>

              <div style={{ marginBottom: 24 }}>
                <label style={{ display: 'block', fontSize: 13, fontWeight: 500, color: '#374151', marginBottom: 6 }}>
                  Initial status
                </label>
                <div style={{ display: 'flex', gap: 10 }}>
                  {['Active', 'Inactive'].map(s => (
                    <div key={s} style={{ flex: 1, padding: '10px 14px', border: `1.5px solid ${s === 'Active' ? '#16a34a' : '#e5e7eb'}`, borderRadius: 8, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 8, background: s === 'Active' ? '#f0fdf4' : '#fff' }}>
                      <span style={{ width: 8, height: 8, borderRadius: '50%', background: s === 'Active' ? '#16a34a' : '#9ca3af', display: 'inline-block' }} />
                      <span style={{ fontSize: 13, fontWeight: 500, color: s === 'Active' ? '#15803d' : '#6b7280' }}>{s}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div style={{ display: 'flex', gap: 10, paddingTop: 4 }}>
                <button
                  onClick={() => { setView('list'); setNewLine(''); setError(''); }}
                  style={{ flex: 1, height: 42, border: '1px solid #e5e7eb', borderRadius: 8, background: '#fff', fontSize: 14, cursor: 'pointer', fontWeight: 500, color: '#374151' }}
                >
                  Cancel
                </button>
                <button
                  onClick={handleAdd}
                  disabled={loading || !newLine.trim()}
                  style={{ flex: 1, height: 42, border: 'none', borderRadius: 8, background: loading || !newLine.trim() ? '#86efac' : '#16a34a', color: '#fff', fontSize: 14, fontWeight: 600, cursor: loading || !newLine.trim() ? 'not-allowed' : 'pointer' }}
                >
                  {loading ? 'Adding…' : '+ Add Line'}
                </button>
              </div>
            </div>

            {/* Right — preview + tips */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>

              {/* Preview */}
              <div style={card}>
                <h2 style={{ fontSize: 15, fontWeight: 600, color: '#111827', margin: '0 0 16px' }}>Preview</h2>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '14px 16px', border: '1px solid #f3f4f6', borderRadius: 10, background: '#f9fafb' }}>
                  <div style={{ width: 40, height: 40, borderRadius: 8, background: newLine.trim() ? getColor(newLine.trim()) + '1a' : '#f3f4f6', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: 13, color: newLine.trim() ? getColor(newLine.trim()) : '#9ca3af', flexShrink: 0 }}>
                    {newLine.trim() ? getInitials(newLine.trim()) : '??'}
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 14, fontWeight: 500, color: newLine.trim() ? '#111827' : '#9ca3af' }}>
                      {newLine.trim() || 'Line name…'}
                    </div>
                    <div style={{ fontSize: 12, color: '#9ca3af' }}>Production line</div>
                  </div>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5, padding: '3px 10px', borderRadius: 20, fontSize: 12, fontWeight: 500, background: '#dcfce7', color: '#15803d' }}>
                    <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#16a34a', display: 'inline-block' }} />
                    Active
                  </span>
                </div>
              </div>

              {/* Tips */}
              <div style={{ ...card, background: '#fffbeb', border: '1px solid #fde68a' }}>
                <div style={{ display: 'flex', gap: 10, alignItems: 'flex-start' }}>
                  <span style={{ fontSize: 18, lineHeight: 1, marginTop: 1 }}>💡</span>
                  <div>
                    <h3 style={{ fontSize: 13, fontWeight: 600, color: '#92400e', margin: '0 0 6px' }}>Tips</h3>
                    <ul style={{ fontSize: 12, color: '#78350f', margin: 0, paddingLeft: 16, lineHeight: 1.7 }}>
                      <li>Use a short and descriptive name</li>
                      <li>Example: "Ligne A", "Assemblage 1", "Packaging 3"</li>
                      <li>Names must be unique in the system</li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* Existing lines */}
              {lines.length > 0 && (
                <div style={card}>
                  <h3 style={{ fontSize: 13, fontWeight: 600, color: '#374151', margin: '0 0 12px' }}>
                    Existing lines ({lines.length})
                  </h3>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                    {lines.slice(0, 5).map(l => (
                      <div key={l.id ?? l.name} style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13, color: '#6b7280' }}>
                        <span style={{ width: 6, height: 6, borderRadius: '50%', background: getColor(l.name), display: 'inline-block', flexShrink: 0 }} />
                        {l.name}
                        <span style={{ marginLeft: 'auto', fontSize: 11, padding: '1px 8px', borderRadius: 20, background: l.active ? '#dcfce7' : '#f3f4f6', color: l.active ? '#15803d' : '#6b7280' }}>
                          {l.active ? 'Active' : 'Inactive'}
                        </span>
                      </div>
                    ))}
                    {lines.length > 5 && (
                      <div style={{ fontSize: 12, color: '#9ca3af', marginTop: 2 }}>+{lines.length - 5} more lines…</div>
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {toast && (
          <div style={{ position: 'fixed', bottom: '1.5rem', right: '1.5rem', padding: '12px 18px', background: '#111827', color: '#fff', borderRadius: 10, fontSize: 13, fontWeight: 500, zIndex: 100, display: 'flex', alignItems: 'center', gap: 8 }}>
            <span style={{ color: '#4ade80' }}>✓</span> {toast}
          </div>
        )}
      </div>
    );
  }

  // ─────────────────────────────────────────────────────────────
  // LIST VIEW
  // ─────────────────────────────────────────────────────────────
  // Function to toggle the active status of a production line
  const handleToggleActive = async (line: ProductionLine) => {
    setLoading(true);
    setError('');
    const updated = { ...line, isActive: !line.isActive };
    try {
      const res = await fetchWithRefresh(`/api/production-lines?id=${encodeURIComponent(line.id)}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ isActive: updated.isActive }),
      });
      if (res.ok) {
        await fetchLines();
        setToast(`Ligne "${line.nom}" ${updated.isActive ? 'activée' : 'désactivée'}`);
      } else {
        setLines(prev => prev.map(l => l.id === line.id ? line : l));
        setError('Erreur lors de la mise à jour');
      }
    } catch {
      setLines(prev => prev.map(l => l.id === line.id ? line : l));
      setError('Erreur lors de la mise à jour');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ background: '#f9fafb', minHeight: '100vh', fontFamily: 'inherit' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '2rem' }}>

        {/* Page header */}
        <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 28 }}>
          <div>
            <h1 style={{ fontSize: 22, fontWeight: 700, color: '#111827', margin: 0 }}>Production Lines</h1>
            <p style={{ fontSize: 13, color: '#6b7280', marginTop: 4, margin: '4px 0 0' }}>
              Manage production lines and their availability
            </p>
          </div>
          <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
            <button
              onClick={fetchLines}
              style={{ height: 38, width: 38, border: '1px solid #e5e7eb', borderRadius: 8, background: '#fff', cursor: 'pointer', fontSize: 16, color: '#6b7280', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
              title="Refresh"
            >
              ↻
            </button>
            <button
              onClick={() => { setView('add'); setError(''); setNewLine(''); }}
              style={{ height: 38, padding: '0 18px', background: '#16a34a', color: '#fff', border: 'none', borderRadius: 8, fontWeight: 600, fontSize: 14, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 6 }}
            >
              + New Line
            </button>
          </div>
        </div>

        {/* Stat cards */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16, marginBottom: 24 }}>
          {[
            { label: 'Total Lines', value: lines.length,  color: '#111827' },
            { label: 'Active',      value: activeCount,   color: '#16a34a' },
            { label: 'Inactive',    value: inactiveCount, color: '#9333ea' },
          ].map(s => (
            <div key={s.label} style={card}>
              <div style={{ fontSize: 13, color: '#6b7280', marginBottom: 8 }}>{s.label}</div>
              <div style={{ fontSize: 30, fontWeight: 700, color: s.color, lineHeight: 1 }}>{s.value}</div>
            </div>
          ))}
        </div>

        {/* Error banner */}
        {error && (
          <div style={{ padding: '10px 14px', background: '#fef2f2', border: '1px solid #fecaca', borderRadius: 8, fontSize: 13, color: '#dc2626', marginBottom: 16, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            {error}
            <button onClick={() => setError('')} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#dc2626', fontSize: 16 }}>✕</button>
          </div>
        )}

        {/* Table card */}
        <div style={{ ...card, padding: 0, overflow: 'hidden' }}>

          {/* Search bar */}
          <div style={{ display: 'flex', alignItems: 'center', padding: '14px 20px', gap: 12, borderBottom: '1px solid #f3f4f6' }}>
            <span style={{ color: '#9ca3af', fontSize: 15 }}>🔍</span>
            <input
              type="text"
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Search by name..."
              style={{ flex: 1, border: 'none', outline: 'none', fontSize: 14, color: '#374151', background: 'transparent' }}
            />
            <select
              value={filter}
              onChange={e => setFilter(e.target.value)}
              style={{ height: 34, padding: '0 10px', border: '1px solid #e5e7eb', borderRadius: 8, fontSize: 13, color: '#374151', background: '#fff', cursor: 'pointer', outline: 'none' }}
            >
              <option value="all">All lines</option>
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
            </select>
          </div>

          {/* Column headers */}
          {filtered.length > 0 && (
            <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 100px', padding: '10px 20px', background: '#f9fafb', borderBottom: '1px solid #f3f4f6' }}>
              {['Line Name', 'Status', 'Color', 'Actions'].map(h => (
                <div key={h} style={{ fontSize: 11, fontWeight: 600, color: '#9ca3af', textTransform: 'uppercase', letterSpacing: '0.05em' }}>{h}</div>
              ))}
            </div>
          )}

          {loading && (
            <div style={{ padding: '3rem', textAlign: 'center', color: '#9ca3af', fontSize: 14 }}>Loading…</div>
          )}

          {!loading && filtered.length === 0 && (
            <div style={{ padding: '4rem', textAlign: 'center' }}>
              <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#d1d5db" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" style={{ margin: '0 auto 12px', display: 'block' }}>
                <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/>
                <path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>
              </svg>
              <div style={{ fontSize: 14, color: '#6b7280' }}>No production lines found</div>
            </div>
          )}

          {!loading && filtered.map((line, i) => {
            const color = getColor(line.nom);
            return (
              <div
                key={line.id}
                style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 100px', padding: '14px 20px', alignItems: 'center', borderBottom: i < filtered.length - 1 ? '1px solid #f9fafb' : 'none', background: '#fff', transition: 'background .1s' }}
                onMouseEnter={e => (e.currentTarget.style.background = '#f9fafb')}
                onMouseLeave={e => (e.currentTarget.style.background = '#fff')}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <div style={{ width: 36, height: 36, borderRadius: 8, background: color + '1a', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: 12, color, flexShrink: 0 }}>
                    {getInitials(line.nom)}
                  </div>
                  <div>
                    <div style={{ fontSize: 14, fontWeight: 500, color: '#111827' }}>{line.nom}</div>
                    <div style={{ fontSize: 12, color: '#9ca3af' }}>Production line</div>
                  </div>
                </div>

                <div>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5, padding: '3px 10px', borderRadius: 20, fontSize: 12, fontWeight: 500, background: line.isActive ? '#dcfce7' : '#f3f4f6', color: line.isActive ? '#15803d' : '#6b7280' }}>
                    <span style={{ width: 6, height: 6, borderRadius: '50%', background: line.isActive ? '#16a34a' : '#9ca3af', display: 'inline-block' }} />
                    {line.isActive ? 'Active' : 'Inactive'}
                  </span>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                  <div style={{ width: 14, height: 14, borderRadius: 4, background: color, flexShrink: 0 }} />
                  <span style={{ fontSize: 12, color: '#6b7280', fontFamily: 'monospace' }}>{color}</span>
                </div>

                <div style={{ display: 'flex', gap: 6 }}>
                  <button
                    onClick={() => handleToggleActive(line)}
                    disabled={loading}
                    title={line.isActive ? 'Deactivate' : 'Activate'}
                    style={{ height: 30, width: 30, border: '1px solid #e5e7eb', borderRadius: 6, background: '#fff', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 13 }}
                  >
                    {line.isActive ? '⏸' : '▶'}
                  </button>
                  <button
                    onClick={() => handleDelete(line.id, line.nom)}
                    disabled={loading || !line.id}
                    title="Delete"
                    style={{ height: 30, width: 30, border: '1px solid #fecaca', borderRadius: 6, background: '#fef2f2', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 13 }}
                  >
                    🗑
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {toast && (
        <div style={{ position: 'fixed', bottom: '1.5rem', right: '1.5rem', padding: '12px 18px', background: '#111827', color: '#fff', borderRadius: 10, fontSize: 13, fontWeight: 500, zIndex: 100, display: 'flex', alignItems: 'center', gap: 8 }}>
          <span style={{ color: '#4ade80' }}>✓</span> {toast}
        </div>
      )}
    </div>
  );
};

export default ProductionLinesPage;