'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Eye, EyeOff, Mail, Lock, ArrowRight, CheckCircle, Bell, Shield } from 'lucide-react'

export default function LoginPage() {
  const [email, setEmail]       = useState('')
  const [password, setPassword] = useState('')
  const [showPwd, setShowPwd]   = useState(false)
  const [remember, setRemember] = useState(false)
  const [loading, setLoading]   = useState(false)
  const [error, setError]       = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError('')

    try {
      const res = await fetch('/api/auth/login', {
        method:  'POST',
        headers: { 'Content-Type': 'application/json' },
        body:    JSON.stringify({ email, password }),
      })

      const data = await res.json()
      if (!res.ok) throw new Error(data.error ?? 'Login error')

      // Force full reload so proxy.ts can read the cookie
      window.location.href = '/dashboard'

    } catch (err: any) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="flex min-h-screen">

      {/* LEFT */}
      <div className="relative hidden w-[420px] flex-col overflow-hidden bg-slate-900 p-10 lg:flex">
        <div className="pointer-events-none absolute -left-28 -top-28 h-80 w-80 rounded-full bg-green-500/10" />
        <div className="pointer-events-none absolute -bottom-24 -right-16 h-64 w-64 rounded-full bg-green-500/8" />

        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-green-500 text-sm font-bold text-white">
            SF
          </div>
          <div>
            <p className="text-sm font-semibold text-slate-100">SmartFactory</p>
            <p className="text-xs text-slate-500">Maintenance Hub</p>
          </div>
        </div>

        <div className="mt-auto pb-4">
          <h1 className="mb-3 text-3xl font-bold leading-snug text-slate-100">
            Welcome to<br />
            <span className="text-green-400">SmartFactory</span>
          </h1>
          <p className="mb-8 text-sm leading-relaxed text-slate-400">
            Monitor all your machines, alerts, and maintenance tasks
            in real time from a centralized platform.
          </p>

          <div className="flex flex-col gap-4">
            {[
              { icon: CheckCircle, label: 'Real-time monitoring of all machines' },
              { icon: Bell,        label: 'Smart alerts and notifications' },
              { icon: Shield,      label: 'Role-based access control and permissions' },
            ].map(({ icon: Icon, label }) => (
              <div key={label} className="flex items-center gap-3 text-slate-300">
                <div className="flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-lg border border-green-500/30 bg-green-500/10">
                  <Icon size={13} className="text-green-400" />
                </div>
                <span className="text-sm">{label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* RIGHT */}
      <div className="flex flex-1 items-center justify-center bg-slate-50 px-6 py-10">
        <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-10 shadow-lg">

          <h2 className="text-2xl font-bold text-slate-900">Sign In</h2>
          <p className="mb-8 mt-1 text-sm text-slate-500">
            Enter your credentials to access your workspace
          </p>

          {error && (
            <div className="mb-5 flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
              ⚠ {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="flex flex-col gap-5">

            <div>
              <label className="mb-1.5 block text-sm font-medium text-slate-700">
                Email address
              </label>
              <div className="relative">
                <Mail size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="email" value={email}
                  onChange={e => setEmail(e.target.value)}
                  placeholder="john.doe@smartfactory.com" required
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2.5 pl-9 pr-4 text-sm outline-none transition focus:border-green-500 focus:bg-white focus:ring-2 focus:ring-green-500/15"
                />
              </div>
            </div>

            <div>
              <label className="mb-1.5 block text-sm font-medium text-slate-700">
                Password
              </label>
              <div className="relative">
                <Lock size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type={showPwd ? 'text' : 'password'} value={password}
                  onChange={e => setPassword(e.target.value)}
                  placeholder="••••••••" required
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2.5 pl-9 pr-10 text-sm outline-none transition focus:border-green-500 focus:bg-white focus:ring-2 focus:ring-green-500/15"
                />
                <button type="button" onClick={() => setShowPwd(!showPwd)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600">
                  {showPwd ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <label className="flex cursor-pointer items-center gap-2">
                <input type="checkbox" checked={remember}
                  onChange={e => setRemember(e.target.checked)}
                  className="accent-green-500" />
                <span className="text-sm text-slate-500">Remember me</span>
              </label>
              <Link href="/forgot-password"
                className="text-sm font-medium text-green-500 hover:underline">
                Forgot password?
              </Link>
            </div>

            <button type="submit" disabled={loading}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-green-500 py-3 text-sm font-semibold text-white transition hover:bg-green-600 disabled:opacity-60">
              {loading
                ? <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                : <> Sign In <ArrowRight size={16} /> </>}
            </button>
          </form>

          <p className="mt-5 text-center text-sm text-slate-500">
            Don't have an account?{' '}
            <Link href="/signup" className="font-medium text-green-500 hover:underline">
              Create an account
            </Link>
          </p>

        </div>
      </div>

    </div>
  )
}