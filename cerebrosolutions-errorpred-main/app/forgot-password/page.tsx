'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Mail, ArrowLeft, ArrowRight, KeyRound } from 'lucide-react'

export default function ForgotPasswordPage() {
  const [email, setEmail]     = useState('')
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  const [error, setError]     = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    setSuccess(false)

    try {
      const res = await fetch('/api/auth/forgot-password', {
        method:  'POST',
        headers: { 'Content-Type': 'application/json' },
        body:    JSON.stringify({ email }),
      })

      const data = await res.json()
      if (!res.ok) throw new Error(data.error ?? 'An error occurred')

      setSuccess(true)
    } catch (err: any) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-green-50/30 to-slate-100 flex items-center justify-center p-4">
      {/* Decorative blobs */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -top-32 -right-32 h-96 w-96 rounded-full bg-green-200/30 blur-3xl" />
        <div className="absolute -bottom-32 -left-32 h-96 w-96 rounded-full bg-emerald-200/20 blur-3xl" />
      </div>

      <div className="relative w-full max-w-md">
        {/* Card */}
        <div className="rounded-2xl border border-white/80 bg-white/70 backdrop-blur-xl shadow-xl shadow-slate-200/60 px-8 py-10">

          {/* Icon badge */}
          <div className="mx-auto mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-green-400 to-emerald-500 shadow-lg shadow-green-200">
            <KeyRound size={24} className="text-white" strokeWidth={2.5} />
          </div>

          {/* Heading */}
          <div className="mb-8 text-center">
            <h2 className="text-2xl font-bold tracking-tight text-slate-900">
              Forgot your password?
            </h2>
            <p className="mt-2 text-sm text-slate-500 leading-relaxed">
              Enter your email to receive<br />a secure reset link.
            </p>
          </div>

          {/* Alerts */}
          {error && (
            <div className="mb-5 flex items-center gap-2.5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
              <span className="text-base">⚠</span>
              {error}
            </div>
          )}

          {success && (
            <div className="mb-5 flex items-start gap-2.5 rounded-xl border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-700">
              <span className="mt-0.5 text-base">✓</span>
              <span>
                A reset email has been sent if the address is associated with an account.
              </span>
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit} className="flex flex-col gap-5">
            <div>
              <label className="mb-1.5 block text-sm font-medium text-slate-700">
                Email address
              </label>
              <div className="relative">
                <Mail
                  size={15}
                  className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
                />
                <input
                  type="email"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  placeholder="john.doe@smartfactory.com"
                  required
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3 pl-10 pr-4 text-sm outline-none transition-all
                    focus:border-green-500 focus:bg-white focus:ring-2 focus:ring-green-500/20
                    placeholder:text-slate-400"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading || success}
              className="group flex w-full items-center justify-center gap-2 rounded-xl
                bg-gradient-to-r from-green-500 to-emerald-500
                py-3 text-sm font-semibold text-white shadow-md shadow-green-200
                transition-all hover:shadow-lg hover:shadow-green-300 hover:brightness-105
                active:scale-[0.98] disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {loading ? (
                <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
              ) : (
                <>
                  Send reset link
                  <ArrowRight size={16} className="transition-transform group-hover:translate-x-0.5" />
                </>
              )}
            </button>
          </form>

          {/* Back link */}
          <div className="mt-7 text-center">
            <Link
              href="/login"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-400 transition-colors hover:text-green-600"
            >
              <ArrowLeft size={14} />
              Back to sign in
            </Link>
          </div>
        </div>

        {/* Bottom hint */}
        <p className="mt-5 text-center text-xs text-slate-400">
          Didn't receive an email?{' '}
          <span className="cursor-pointer font-medium text-slate-500 hover:text-green-600 transition-colors">
            Check your spam folder
          </span>
        </p>
      </div>
    </div>
  )
}