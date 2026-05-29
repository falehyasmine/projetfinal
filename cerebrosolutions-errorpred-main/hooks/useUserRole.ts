'use client'

import { useState, useEffect, useCallback } from 'react'
import { Role, PERMISSIONS, can as canCheck, canAccessRoute as canAccessRouteCheck } from '@/lib/permissions'

interface User {
  id: string
  email: string
  nom: string
  prenom: string
  role: Role
}

interface UseUserRoleReturn {
  user: User | null
  role: Role | null
  loading: boolean
  isAuthenticated: boolean
  can: (permission: keyof typeof PERMISSIONS.SUPER_ADMIN) => boolean
  canAccessRoute: (route: string) => boolean
  roleLabel: string
  roleColor: string
  roleBg: string
  refresh: () => void
}

export function useUserRole(): UseUserRoleReturn {
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)

  const loadUser = useCallback(() => {
    try {
      // Try cookie first
      const cookieUser = document.cookie
        .split('; ')
        .find(c => c.startsWith('sf_user='))
        ?.split('=')[1]

      const stored = cookieUser ?? localStorage.getItem('sf_user')

      if (stored) {
        const parsed = JSON.parse(decodeURIComponent(stored))
        setUser(parsed)
      } else {
        setUser(null)
      }
    } catch (error) {
      console.error('Error loading user:', error)
      setUser(null)
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    loadUser()
  }, [loadUser])

  const role = user?.role ?? null

  const can = useCallback(
    (permission: keyof typeof PERMISSIONS.SUPER_ADMIN): boolean => {
      if (!role) return false
      return canCheck(role, permission)
    },
    [role]
  )

  const canAccessRoute = useCallback(
    (route: string): boolean => {
      if (!role) return false
      return canAccessRouteCheck(role, route)
    },
    [role]
  )

  const roleInfo = role ? PERMISSIONS[role] : null

  return {
    user,
    role,
    loading,
    isAuthenticated: !!user,
    can,
    canAccessRoute,
    roleLabel: roleInfo?.label ?? 'Unknown',
    roleColor: roleInfo?.color ?? 'text-gray-600',
    roleBg: roleInfo?.bg ?? 'bg-gray-50',
    refresh: loadUser,
  }
}
