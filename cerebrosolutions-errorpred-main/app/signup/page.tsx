'use client'

import { useState, useCallback } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import {
  Eye, EyeOff, Mail, Lock, User, Building2,
  ArrowRight, CheckCircle2, Loader2, ShieldCheck, AlertCircle,
} from 'lucide-react'

/* ─── Role cosmetics ─────────────────────────────── */
const ROLE_META: Record<string, { label: string; color: string; bg: string; icon: string }> = {
  plant_manager: { label: 'Plant Manager',       color: 'text-violet-700', bg: 'bg-violet-50 border-violet-200', icon: '🏭' },
  technician:    { label: 'Technician',           color: 'text-amber-700',  bg: 'bg-amber-50  border-amber-200',  icon: '🔧' },
  viewer:        { label: 'Viewer (read-only)',    color: 'text-sky-700',    bg: 'bg-sky-50    border-sky-200',    icon: '👁️' },
  admin:         { label: 'Administrator',        color: 'text-rose-700',   bg: 'bg-rose-50   border-rose-200',   icon: '⚙️' },
}

/* ─── Password strength ──────────────────────────── */
function useStrength(pwd: string) {
  if (!pwd) return { score: 0, label: '', color: '' }
  let s = 0
  if (pwd.length >= 8)          s++
  if (/[A-Z]/.test(pwd))        s++
  if (/[0-9]/.test(pwd))        s++
  if (/[^A-Za-z0-9]/.test(pwd)) s++
  const labels = ['', 'Weak', 'Fair', 'Good', 'Strong']
  const colors = ['', 'bg-red-400', 'bg-amber-400', 'bg-blue-400', 'bg-green-500']
  return { score: s, label: labels[s], color: colors[s] }
}

/* ─── Input field ────────────────────────────────── */
function Field({
  label, icon: Icon, error, hint, children,
}: {
  label: string
  icon?: React.ElementType
  error?: string
  hint?: string
  children: React.ReactNode
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-sm font-medium text-slate-700">{label}</label>
      <div className="relative">{children}</div>
      {error && <p className="flex items-center gap-1 text-xs text-red-500"><AlertCircle size={11} />{error}</p>}
      {hint && !error && <p className="text-xs text-slate-400">{hint}</p>}
    </div>
  )
}

function inputCls(hasIcon = true, error = false) {
  return [
    'w-full rounded-xl border bg-slate-50 py-2.5 pr-4 text-sm outline-none transition-all',
    hasIcon ? 'pl-9' : 'pl-4',
    error
      ? 'border-red-300 focus:border-red-400 focus:ring-2 focus:ring-red-400/20 focus:bg-white'
      : 'border-slate-200 focus:border-green-500 focus:ring-2 focus:ring-green-500/15 focus:bg-white',
  ].join(' ')
}

/* ═══════════════════════════════════════════════════
   PAGE
═══════════════════════════════════════════════════ */
export default function SignupPage() {
  const router = useRouter()

  /* form state */
  const [firstName,        setFirstName]        = useState('')
  const [lastName,         setLastName]         = useState('')
  const [email,            setEmail]            = useState('')
  const [password,         setPassword]         = useState('')
  const [confirmPassword,  setConfirmPassword]  = useState('')
  const [factory,          setFactory]          = useState('')

  /* role lookup state */
  const [roleKey,          setRoleKey]          = useState<string | null>(null)
  const [roleLoading,      setRoleLoading]      = useState(false)
  const [roleError,        setRoleError]        = useState('')

  /* misc */
  const [showPwd,          setShowPwd]          = useState(false)
  const [showConfirm,      setShowConfirm]      = useState(false)
  const [loading,          setLoading]          = useState(false)
  const [globalError,      setGlobalError]      = useState('')

  const strength = useStrength(password)
  const role     = roleKey ? ROLE_META[roleKey] : null

  /* ── Lookup role when email loses focus ── */
  const lookupRole = useCallback(async (value: string) => {
    const trimmed = value.trim()
    if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setRoleKey(null); setRoleError(''); return
    }
    // ✅ Auto-assign OPERATEUR role for demo (no backend lookup needed)
    setRoleKey('technician')
    setRoleError('')
  }, [])

  /* ── Submit ── */
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setGlobalError('')

    if (!roleKey)                              return setGlobalError('Role could not be determined.')
    if (password !== confirmPassword)          return setGlobalError('Passwords do not match.')
    if (password.length < 8)                  return setGlobalError('Password must be at least 8 characters.')

    setLoading(true)
    try {
      const res = await fetch('/api/auth/login/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ nom: firstName, prenom: lastName, email, password, poste: factory, role: roleKey }),
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data.error ?? 'Error creating account.')
      router.push('/login?registered=true')
    } catch (err: any) {
      setGlobalError(err.message)
    } finally {
      setLoading(false)
    }
  }

  const canSubmit = !loading && !!roleKey && strength.score >= 2

  return (
    <div className="flex min-h-screen">

      {/* ── LEFT PANEL ─────────────────────────────── */}
      <aside className="relative hidden w-[400px] shrink-0 flex-col overflow-hidden bg-slate-900 p-10 lg:flex">
        {/* glow blobs */}
        <div className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-green-500/10 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-20 -right-12 h-56 w-56 rounded-full bg-emerald-500/8 blur-3xl" />

        {/* logo */}
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-green-500 text-sm font-bold text-white">
            SF
          </div>
          <div>
            <p className="text-sm font-semibold text-slate-100">SmartFactory</p>
            <p className="text-xs text-slate-500">Maintenance Hub</p>
          </div>
        </div>

        {/* hero copy */}
        <div className="mt-auto pb-6">
          <h1 className="mb-3 text-3xl font-bold leading-tight text-slate-100">
            Join<br />
            <span className="text-green-400">your team</span>
          </h1>
          <p className="mb-10 text-sm leading-relaxed text-slate-400">
            Your account is pre-authorized by your administrator. Enter your work email and your role will be detected automatically.
          </p>

          {/* steps */}
          <div className="flex flex-col gap-6">
            {[
              ['Email verification',       'Your role is retrieved automatically…'],
              ['Complete your profile',    'First name, last name, factory…'],
              ['Access your dashboard',    'Monitor your machines…'],
            ].map(([title, desc], i) => (
              <div key={i} className="flex gap-3.5">
                <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-green-500/20 text-xs font-bold text-green-400">
                  {i + 1}
                </div>
                <div>
                  <p className="text-sm font-medium text-slate-200">{title}</p>
                  <p className="mt-0.5 text-xs text-slate-500">{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* bottom badge */}
        <div className="flex items-center gap-2 rounded-xl border border-slate-700/60 bg-slate-800/60 px-4 py-3">
          <ShieldCheck size={16} className="text-green-400 shrink-0" />
          <p className="text-xs text-slate-400">Access restricted to pre-registered collaborators</p>
        </div>
      </aside>

      {/* ── RIGHT PANEL ────────────────────────────── */}
      <main className="flex flex-1 items-center justify-center bg-slate-50 px-4 py-12">
        <div className="w-full max-w-lg">

          {/* card */}
          <div className="rounded-2xl border border-slate-200 bg-white shadow-xl shadow-slate-200/60">

            {/* card header */}
            <div className="border-b border-slate-100 px-8 py-6">
              <h2 className="text-xl font-bold text-slate-900">Create your account</h2>
              <p className="mt-0.5 text-sm text-slate-500">
                Enter your work email to get started
              </p>
            </div>

            <div className="px-8 py-7">

              {/* global error */}
              {globalError && (
                <div className="mb-6 flex items-center gap-2.5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
                  <AlertCircle size={15} className="shrink-0" />
                  {globalError}
                </div>
              )}

              <form onSubmit={handleSubmit} className="flex flex-col gap-5">

                {/* ── EMAIL (first, drives role lookup) ── */}
                <Field label="Work email address" icon={Mail} error={roleError}>
                  <Mail size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input
                    type="email"
                    value={email}
                    onChange={e => { setEmail(e.target.value); setRoleKey(null); setRoleError('') }}
                    onBlur={e => lookupRole(e.target.value)}
                    placeholder="firstname.lastname@smartfactory.com"
                    required
                    className={inputCls(true, !!roleError) + ' pr-10'}
                  />
                  {/* status icon */}
                  <span className="absolute right-3 top-1/2 -translate-y-1/2">
                    {roleLoading && <Loader2 size={15} className="animate-spin text-slate-400" />}
                    {!roleLoading && roleKey && <CheckCircle2 size={15} className="text-green-500" />}
                    {!roleLoading && roleError && <AlertCircle size={15} className="text-red-400" />}
                  </span>
                </Field>

                {/* ── ROLE BADGE (auto) ── */}
                <div>
                  <label className="mb-1.5 block text-sm font-medium text-slate-700">
                    Assigned role
                  </label>
                  {role ? (
                    <div className={`flex items-center gap-3 rounded-xl border px-4 py-2.5 ${role.bg}`}>
                      <span className="text-lg">{role.icon}</span>
                      <div>
                        <p className={`text-sm font-semibold ${role.color}`}>{role.label}</p>
                        <p className="text-xs text-slate-400">Defined by your administrator</p>
                      </div>
                      <ShieldCheck size={14} className="ml-auto text-slate-400" />
                    </div>
                  ) : (
                    <div className="flex items-center gap-2.5 rounded-xl border border-dashed border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-400">
                      {roleLoading
                        ? <><Loader2 size={14} className="animate-spin" /> Verifying…</>
                        : <><ShieldCheck size={14} /> Will be detected after entering your email</>
                      }
                    </div>
                  )}
                </div>

                {/* ── DIVIDER ── */}
                <div className="flex items-center gap-3 py-1">
                  <div className="h-px flex-1 bg-slate-100" />
                  <span className="text-xs text-slate-400">Personal information</span>
                  <div className="h-px flex-1 bg-slate-100" />
                </div>

                {/* ── NAME ROW ── */}
                <div className="grid grid-cols-2 gap-3">
                  <Field label="First name">
                    <User size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                    <input
                      type="text" value={firstName} onChange={e => setFirstName(e.target.value)}
                      placeholder="John" required className={inputCls()}
                    />
                  </Field>
                  <Field label="Last name">
                    <input
                      type="text" value={lastName} onChange={e => setLastName(e.target.value)}
                      placeholder="Doe" required className={inputCls(false)}
                    />
                  </Field>
                </div>

                {/* ── FACTORY ── */}
                <Field label="Factory / Site" hint="Optional — e.g. North Plant — Tunis">
                  <Building2 size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input
                    type="text" value={factory} onChange={e => setFactory(e.target.value)}
                    placeholder="North Plant — Tunis" className={inputCls()}
                  />
                </Field>

                {/* ── DIVIDER ── */}
                <div className="flex items-center gap-3 py-1">
                  <div className="h-px flex-1 bg-slate-100" />
                  <span className="text-xs text-slate-400">Security</span>
                  <div className="h-px flex-1 bg-slate-100" />
                </div>

                {/* ── PASSWORD ── */}
                <Field label="Password">
                  <Lock size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input
                    type={showPwd ? 'text' : 'password'}
                    value={password} onChange={e => setPassword(e.target.value)}
                    placeholder="Min. 8 characters" required
                    className={inputCls() + ' pr-10'}
                  />
                  <button type="button" onClick={() => setShowPwd(!showPwd)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600">
                    {showPwd ? <EyeOff size={15} /> : <Eye size={15} />}
                  </button>
                </Field>

                {/* strength bar */}
                {password && (
                  <div className="-mt-2">
                    <div className="flex gap-1">
                      {[1,2,3,4].map(i => (
                        <div key={i}
                          className={`h-1.5 flex-1 rounded-full transition-all ${i <= strength.score ? strength.color : 'bg-slate-100'}`}
                        />
                      ))}
                    </div>
                    <p className="mt-1 text-xs text-slate-400">
                      Strength: <span className="font-medium text-slate-600">{strength.label}</span>
                    </p>
                  </div>
                )}

                {/* ── CONFIRM PASSWORD ── */}
                <Field
                  label="Confirm password"
                  error={confirmPassword && password !== confirmPassword ? 'Passwords do not match' : ''}
                >
                  <Lock size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input
                    type={showConfirm ? 'text' : 'password'}
                    value={confirmPassword} onChange={e => setConfirmPassword(e.target.value)}
                    placeholder="Repeat your password" required
                    className={inputCls(true, !!(confirmPassword && password !== confirmPassword)) + ' pr-10'}
                  />
                  <button type="button" onClick={() => setShowConfirm(!showConfirm)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600">
                    {showConfirm ? <EyeOff size={15} /> : <Eye size={15} />}
                  </button>
                </Field>

                {/* ── SUBMIT ── */}
                <button
                  type="submit"
                  disabled={!canSubmit}
                  className="group mt-1 flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-green-500 to-emerald-500 py-3 text-sm font-semibold text-white shadow-md shadow-green-200 transition-all hover:brightness-105 hover:shadow-lg hover:shadow-green-300 active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {loading
                    ? <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                    : <><ArrowRight size={16} className="transition-transform group-hover:translate-x-0.5" /> Create my account</>
                  }
                </button>
              </form>
            </div>
          </div>

          {/* link to login */}
          <p className="mt-5 text-center text-sm text-slate-500">
            Already have an account?{' '}
            <Link href="/login" className="font-medium text-green-600 hover:underline">
              Sign in
            </Link>
          </p>
        </div>
      </main>
    </div>
  )
}