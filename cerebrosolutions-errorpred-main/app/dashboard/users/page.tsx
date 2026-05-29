'use client'

import { User, Plus, Search, Pencil, PowerOff, X, Check, ChevronDown, RefreshCw, Trash } from 'lucide-react'
import { useState, useEffect } from 'react'
import { fetchWithRefresh } from '../../lib/fetchWithRefresh'
import { useAuth } from '@/hooks/useAuth'

// API proxy routes are used; no direct API URL needed

// ─── Types ────────────────────────────────────────────────
interface UserData {
  id:            string
  email:         string
  nom:           string
  prenom:        string
  role:          'SUPER_ADMIN' | 'ADMIN' | 'SUPERVISEUR' | 'TECHNICIEN' | 'OPERATEUR'
  isActive:      boolean
  poste:         string | null
  ligneAffectee: string | null
  carteRFID_UID: string | null
  createdAt:     string
}

const emptyForm = {
  email:         '',
  password:      '',
  nom:           '',
  prenom:        '',
  role:          'TECHNICIEN' as UserData['role'],
  poste:         '',
  ligneAffectee: '',
  carteRFID_UID: '',
}

// ─── Role config ──────────────────────────────────────────
const roleConfig: Record<string, { label: string; color: string; bg: string }> = {
  SUPER_ADMIN: { label: 'Super Admin',  color: 'text-red-500',    bg: 'bg-red-500/10 border-red-500/20'       },
  ADMIN:       { label: 'Admin',        color: 'text-orange-400', bg: 'bg-orange-500/10 border-orange-500/20' },
  SUPERVISEUR: { label: 'Supervisor',   color: 'text-blue-400',   bg: 'bg-blue-500/10 border-blue-500/20'     },
  TECHNICIEN:  { label: 'Technician',   color: 'text-purple-400', bg: 'bg-purple-500/10 border-purple-500/20' },
  OPERATEUR:   { label: 'Operator',     color: 'text-green-400',  bg: 'bg-green-500/10 border-green-500/20'   },
}

// ─── Page ─────────────────────────────────────────────────
export default function UsersPage() {
  // Suppression réelle
  async function handleDeleteUser(id: string) {
    if (!window.confirm('Supprimer définitivement cet utilisateur ?')) return;
    setSaving(true);
    setError('');
    try {
      const res = await fetchWithRefresh(`/api/users/${id}`, { method: 'DELETE' });
      if (!res.ok) {
        const data = await res.json();
        setError(data?.message ?? 'Erreur lors de la suppression');
        return;
      }
      fetchUsers();
    } catch (err) {
      setError('Erreur réseau ou serveur lors de la suppression');
      console.error(err);
    } finally {
      setSaving(false);
    }
  }
  const { user: currentUser } = useAuth()

  const [users, setUsers]           = useState<UserData[]>([])
  const [loading, setLoading]       = useState(true)
  const [search, setSearch]         = useState('')
  const [filterRole, setFilterRole] = useState('ALL')
  const [showModal, setShowModal]   = useState(false)
  const [editTarget, setEditTarget] = useState<UserData | null>(null)
  const [form, setForm]             = useState(emptyForm)
  const [saving, setSaving]         = useState(false)
  const [error, setError]           = useState('')



  // ── Fetch ────────────────────────────────────────────────
  async function fetchUsers() {
    setLoading(true)
    try {
      const res = await fetchWithRefresh('/api/users')
      if (res.ok) setUsers(await res.json())
    } catch (err) {
      console.error('Fetch users error:', err)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { fetchUsers() }, [])

  // ── Modal helpers ────────────────────────────────────────
  function openCreate() {
    setEditTarget(null)
    setForm(emptyForm)
    setError('')
    setShowModal(true)
  }

  function openEdit(u: UserData) {
    setEditTarget(u)
    setForm({
      email:         u.email,
      password:      '',
      nom:           u.nom,
      prenom:        u.prenom,
      role:          u.role,
      poste:         u.poste ?? '',
      ligneAffectee: u.ligneAffectee ?? '',
      carteRFID_UID: u.carteRFID_UID ?? '',
    })
    setError('')
    setShowModal(true)
  }

  async function handleSubmit() {
    if (!form.email || !form.nom || !form.prenom) {
      setError('Email, last name and first name are required.')
      return
    }
    if (!editTarget && !form.password) {
      setError('Password is required when creating a user.')
      return
    }
    setSaving(true)
    setError('')
    try {
      const url    = editTarget ? `/api/users/${editTarget.id}` : '/api/users'
      const method = editTarget ? 'PATCH' : 'POST'
      const body: any = { ...form }
      if (editTarget && !body.password) delete body.password
      if (!body.poste)         delete body.poste
      if (!body.ligneAffectee) delete body.ligneAffectee
      if (!body.carteRFID_UID) delete body.carteRFID_UID

      const res = await fetchWithRefresh(url, { method, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) })
      if (!res.ok) {
        const data = await res.json()
        setError(data?.message ?? 'Server error')
        return
      }
      setShowModal(false)
      fetchUsers()
    } finally {
      setSaving(false)
    }
  }

  async function handleToggleActive(u: UserData) {
    await fetchWithRefresh(`/api/users/${u.id}/toggle-active`, { method: 'PATCH', headers: { 'Content-Type': 'application/json' } })
    fetchUsers()
  }

  // ── Filters ──────────────────────────────────────────────
  const filtered = users.filter(u => {
    const q    = search.toLowerCase()
    const name = `${u.prenom} ${u.nom}`.toLowerCase()
    const matchSearch = name.includes(q) || u.email.toLowerCase().includes(q)
    const matchRole   = filterRole === 'ALL' || u.role === filterRole
    return matchSearch && matchRole
  })

  // ── Stats ────────────────────────────────────────────────
  const stats = {
    total:       users.length,
    active:      users.filter(u => u.isActive).length,
    technicians: users.filter(u => u.role === 'TECHNICIEN').length,
    supervisors: users.filter(u => u.role === 'SUPERVISEUR').length,
  }

  return (
    <div className="space-y-6">

      {/* ── Header ───────────────────────────────────────── */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-foreground">User Management</h1>
          <p className="text-sm text-muted-foreground mt-1">
            Manage team accounts and access rights
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={fetchUsers}
            className="p-2.5 border border-border rounded-lg hover:bg-muted transition-colors text-muted-foreground"
            title="Refresh"
          >
            <RefreshCw size={15} className={loading ? 'animate-spin' : ''} />
          </button>
          <button
            onClick={openCreate}
            className="flex items-center gap-2 px-4 py-2.5 bg-primary text-primary-foreground rounded-lg text-sm font-medium hover:opacity-90 transition-opacity"
          >
            <Plus size={16} />
            New User
          </button>
        </div>
      </div>

      {/* ── Stats ────────────────────────────────────────── */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {[
          { label: 'Total Users',  value: stats.total,       color: 'text-foreground'  },
          { label: 'Active',       value: stats.active,      color: 'text-green-400'   },
          { label: 'Technicians',  value: stats.technicians, color: 'text-purple-400'  },
          { label: 'Supervisors',  value: stats.supervisors, color: 'text-blue-400'    },
        ].map(s => (
          <div key={s.label} className="bg-card border border-border rounded-xl px-4 py-3">
            <p className="text-xs text-muted-foreground">{s.label}</p>
            <p className={`text-2xl font-bold mt-1 ${s.color}`}>{s.value}</p>
          </div>
        ))}
      </div>

      {/* ── Filters ──────────────────────────────────────── */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search by name or email..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="w-full pl-9 pr-4 py-2.5 bg-card border border-border rounded-lg text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-primary"
          />
        </div>
        <div className="relative">
          <select
            value={filterRole}
            onChange={e => setFilterRole(e.target.value)}
            className="appearance-none pl-4 pr-9 py-2.5 bg-card border border-border rounded-lg text-sm text-foreground focus:outline-none focus:ring-1 focus:ring-primary cursor-pointer"
          >
            <option value="ALL">All roles</option>
            <option value="SUPER_ADMIN">Super Admin</option>
            <option value="ADMIN">Admin</option>
            <option value="SUPERVISEUR">Supervisor</option>
            <option value="TECHNICIEN">Technician</option>
            <option value="OPERATEUR">Operator</option>
          </select>
          <ChevronDown size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none" />
        </div>
      </div>

      {/* ── Table ────────────────────────────────────────── */}
      <div className="bg-card border border-border rounded-xl overflow-hidden">
        {loading ? (
          <div className="flex items-center justify-center py-16">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary" />
          </div>
        ) : filtered.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16 text-muted-foreground gap-3">
            <User size={32} className="opacity-30" />
            <p className="text-sm">No users found</p>
          </div>
        ) : (
          <table className="w-full">
            <thead>
              <tr className="border-b border-border bg-muted/30">
                <th className="text-left px-5 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider">User</th>
                <th className="text-left px-5 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider hidden md:table-cell">Email</th>
                <th className="text-left px-5 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider">Role</th>
                <th className="text-left px-5 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider hidden lg:table-cell">Position</th>
                <th className="text-left px-5 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider hidden lg:table-cell">RFID</th>
                <th className="text-left px-5 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider">Status</th>
                <th className="px-5 py-3" />
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {filtered.map(u => {
                const cfg      = roleConfig[u.role]
                const initials = `${u.prenom.charAt(0)}${u.nom.charAt(0)}`
                const isSelf   = u.id === currentUser?.id
                return (
                  <tr key={u.id} className="hover:bg-muted/20 transition-colors group">
                    {/* User */}
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-full bg-primary flex items-center justify-center text-primary-foreground text-sm font-bold uppercase flex-shrink-0">
                          {initials}
                        </div>
                        <div>
                          <p className="text-sm font-medium text-foreground">
                            {u.prenom} {u.nom}
                            {isSelf && (
                              <span className="ml-2 text-xs text-muted-foreground">(you)</span>
                            )}
                          </p>
                          <p className="text-xs text-muted-foreground md:hidden">{u.email}</p>
                        </div>
                      </div>
                    </td>
                    {/* Email */}
                    <td className="px-5 py-4 hidden md:table-cell">
                      <span className="text-sm text-muted-foreground">{u.email}</span>
                    </td>
                    {/* Role */}
                    <td className="px-5 py-4">
                      <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium border ${cfg.bg} ${cfg.color}`}>
                        {cfg.label}
                      </span>
                    </td>
                    {/* Position */}
                    <td className="px-5 py-4 hidden lg:table-cell">
                      <span className="text-xs text-muted-foreground">{u.poste ?? '—'}</span>
                    </td>
                    {/* RFID */}
                    <td className="px-5 py-4 hidden lg:table-cell">
                      {u.carteRFID_UID ? (
                        <span className="font-mono text-xs bg-muted px-2 py-0.5 rounded text-foreground">
                          {u.carteRFID_UID}
                        </span>
                      ) : (
                        <span className="text-xs text-muted-foreground">—</span>
                      )}
                    </td>
                    {/* Status */}
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-2">
                        <div className={`w-2 h-2 rounded-full flex-shrink-0 ${u.isActive ? 'bg-green-400 animate-pulse' : 'bg-muted-foreground'}`} />
                        <span className="text-xs text-muted-foreground">
                          {u.isActive ? 'Active' : 'Inactive'}
                        </span>
                      </div>
                    </td>
                    {/* Actions */}
                    <td className="px-5 py-4">
                      <div className="flex items-center justify-end gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button
                          onClick={() => openEdit(u)}
                          className="p-1.5 hover:bg-muted rounded-lg transition-colors text-muted-foreground hover:text-foreground"
                          title="Edit"
                        >
                          <Pencil size={14} />
                        </button>
                        {!isSelf && (
                          <>
                            <button
                              onClick={() => handleToggleActive(u)}
                              className={`p-1.5 rounded-lg transition-colors text-muted-foreground ${
                                u.isActive
                                  ? 'hover:bg-red-500/10 hover:text-red-500'
                                  : 'hover:bg-green-500/10 hover:text-green-500'
                              }`}
                              title={u.isActive ? 'Deactivate' : 'Activate'}
                            >
                              {u.isActive ? <PowerOff size={14} /> : <Check size={14} />}
                            </button>
                            {/* Vrai bouton de suppression, visible seulement pour SUPER_ADMIN */}
                            {currentUser?.role === 'SUPER_ADMIN' && (
                              <button
                                onClick={() => handleDeleteUser(u.id)}
                                className="p-1.5 rounded-lg transition-colors text-red-500 hover:bg-red-500/10 ml-1"
                                title="Supprimer définitivement"
                              >
                                <Trash size={14} />
                              </button>
                            )}
                          </>
                        )}
                      </div>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        )}
      </div>

      {/* ── Modal ────────────────────────────────────────── */}
      {showModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-card border border-border rounded-2xl w-full max-w-lg shadow-2xl max-h-[90vh] overflow-y-auto">

            {/* Header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-border sticky top-0 bg-card">
              <h2 className="text-base font-semibold text-foreground">
                {editTarget ? 'Edit User' : 'New User'}
              </h2>
              <button onClick={() => setShowModal(false)} className="p-1.5 hover:bg-muted rounded-lg transition-colors">
                <X size={16} className="text-muted-foreground" />
              </button>
            </div>

            {/* Body */}
            <div className="px-6 py-5 space-y-4">

              {/* First name + Last name */}
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">First name *</label>
                  <input
                    type="text"
                    placeholder="First name"
                    value={form.prenom}
                    onChange={e => setForm(f => ({ ...f, prenom: e.target.value }))}
                    className="w-full px-3.5 py-2.5 bg-muted/50 border border-border rounded-lg text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Last name *</label>
                  <input
                    type="text"
                    placeholder="Last name"
                    value={form.nom}
                    onChange={e => setForm(f => ({ ...f, nom: e.target.value }))}
                    className="w-full px-3.5 py-2.5 bg-muted/50 border border-border rounded-lg text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                  />
                </div>
              </div>

              {/* Email */}
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Email *</label>
                <input
                  type="email"
                  placeholder="email@example.com"
                  value={form.email}
                  onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
                  className="w-full px-3.5 py-2.5 bg-muted/50 border border-border rounded-lg text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                />
              </div>

              {/* Password */}
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                  Password {editTarget ? '(leave blank to keep current)' : '*'}
                </label>
                <input
                  type="password"
                  placeholder={editTarget ? '••••••••' : 'Minimum 8 characters'}
                  value={form.password}
                  onChange={e => setForm(f => ({ ...f, password: e.target.value }))}
                  className="w-full px-3.5 py-2.5 bg-muted/50 border border-border rounded-lg text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                />
              </div>

              {/* Role */}
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Role *</label>
                <div className="grid grid-cols-3 gap-2">
                  {(Object.keys(roleConfig) as Array<keyof typeof roleConfig>).map(r => {
                    const cfg      = roleConfig[r]
                    const selected = form.role === r
                    return (
                      <button
                        key={r}
                        onClick={() => setForm(f => ({ ...f, role: r as UserData['role'] }))}
                        className={`py-2.5 px-2 rounded-xl border text-xs font-medium transition-all ${
                          selected
                            ? `${cfg.bg} ${cfg.color} border-current`
                            : 'border-border text-muted-foreground hover:bg-muted/50'
                        }`}
                      >
                        {cfg.label}
                        {selected && <Check size={10} className="inline ml-1" />}
                      </button>
                    )
                  })}
                </div>
              </div>

              {/* Position */}
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Position</label>
                <input
                  type="text"
                  placeholder="e.g. Maintenance Technician"
                  value={form.poste}
                  onChange={e => setForm(f => ({ ...f, poste: e.target.value }))}
                  className="w-full px-3.5 py-2.5 bg-muted/50 border border-border rounded-lg text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                />
              </div>

              {/* Production Line */}
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Production Line</label>
                <input
                  type="text"
                  placeholder="e.g. Line 1"
                  value={form.ligneAffectee}
                  onChange={e => setForm(f => ({ ...f, ligneAffectee: e.target.value }))}
                  className="w-full px-3.5 py-2.5 bg-muted/50 border border-border rounded-lg text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                />
              </div>

              {/* RFID — only for Technician and Supervisor */}
              {(form.role === 'TECHNICIEN' || form.role === 'SUPERVISEUR') && (
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                    RFID Card UID
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. 24FDF804"
                    value={form.carteRFID_UID}
                    onChange={e => setForm(f => ({ ...f, carteRFID_UID: e.target.value.toUpperCase() }))}
                    className="w-full px-3.5 py-2.5 bg-muted/50 border border-border rounded-lg text-sm font-mono text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                  />
                  <p className="text-xs text-muted-foreground">
                    Used for physical identification when resolving alerts at the machine
                  </p>
                </div>
              )}

              {/* Error */}
              {error && (
                <p className="text-xs text-red-500 bg-red-500/10 border border-red-500/20 px-3 py-2 rounded-lg">
                  {error}
                </p>
              )}
            </div>

            {/* Footer */}
            <div className="flex items-center justify-end gap-3 px-6 py-4 border-t border-border sticky bottom-0 bg-card">
              <button
                onClick={() => setShowModal(false)}
                className="px-4 py-2 text-sm text-muted-foreground hover:text-foreground hover:bg-muted rounded-lg transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleSubmit}
                disabled={saving}
                className="flex items-center gap-2 px-5 py-2 bg-primary text-primary-foreground text-sm font-medium rounded-lg hover:opacity-90 transition-opacity disabled:opacity-50"
              >
                {saving ? (
                  <div className="w-4 h-4 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" />
                ) : (
                  <Check size={15} />
                )}
                {editTarget ? 'Update User' : 'Create User'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}