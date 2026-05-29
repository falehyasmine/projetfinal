'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { can, PERMISSIONS } from '@/lib/permissions'
import type { Role } from '@/lib/permissions'

export interface AuthUser {
  id:            string
  email:         string
  role:          Role
  nom:           string
  prenom:        string
  poste:         string | null
  ligneAffectee: string | null
}

export function useAuth(
  requiredPermission?: keyof typeof PERMISSIONS.SUPER_ADMIN
) {
  const router = useRouter()
  const [user, setUser]       = useState<AuthUser | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const cookieUser = document.cookie
      .split('; ')
      .find(c => c.startsWith('sf_user='))
      ?.split('=')[1]

    const stored = cookieUser ?? localStorage.getItem('sf_user')

    if (!stored) {
      router.push('/login')
      return
    }

    try {
      const parsed = JSON.parse(decodeURIComponent(stored)) as AuthUser
      setUser(parsed)

      if (requiredPermission && !can(parsed.role, requiredPermission)) {
        router.push('/dashboard')
      }
    } catch {
      router.push('/login')
    } finally {
      setLoading(false)
    }
  }, [requiredPermission, router])

  const hasPermission = (
    permission: keyof typeof PERMISSIONS.SUPER_ADMIN
  ): boolean => {
    if (!user) return false
    return can(user.role, permission)
  }

  const logout = async () => {
    await fetch('/api/auth/login/logout', { method: 'POST' })
    localStorage.removeItem('sf_user')
    window.location.href = '/login'
  }

  return { user, loading, can: hasPermission, logout }
}