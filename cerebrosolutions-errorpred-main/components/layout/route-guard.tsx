'use client'

import { useEffect, useState } from 'react'
import { useRouter, usePathname } from 'next/navigation'
import { canAccessRoute, can, ROUTE_PERMISSIONS, type Role, PERMISSIONS } from '@/lib/permissions'
import { Loader2, ShieldX } from 'lucide-react'

interface RouteGuardProps {
  children: React.ReactNode
  requiredPermission?: keyof typeof PERMISSIONS.SUPER_ADMIN
}

export function RouteGuard({ children, requiredPermission }: RouteGuardProps) {
  const router = useRouter()
  const pathname = usePathname()
  const [authorized, setAuthorized] = useState(false)
  const [loading, setLoading] = useState(true)
  const [userRole, setUserRole] = useState<Role | null>(null)

  useEffect(() => {
    checkAuth()
  }, [pathname])

  const checkAuth = () => {
    // Récupérer l'utilisateur
    const cookieUser = document.cookie
      .split('; ')
      .find(c => c.startsWith('sf_user='))
      ?.split('=')[1]

    const stored = cookieUser ?? localStorage.getItem('sf_user')

    if (!stored) {
      router.push('/login')
      setLoading(false)
      return
    }

    try {
      const user = JSON.parse(decodeURIComponent(stored))
      const role = user.role as Role
      setUserRole(role)

      // Vérifier l'accès à la route
      const hasRouteAccess = canAccessRoute(role, pathname)
      
      // Vérifier la permission spécifique si demandée
      let hasPermission = true
      if (requiredPermission) {
        hasPermission = can(role, requiredPermission)
      } else {
        // Vérifier si la route a une permission mappée
        const routePermission = ROUTE_PERMISSIONS[pathname]
        if (routePermission) {
          hasPermission = can(role, routePermission)
        }
      }

      if (!hasRouteAccess || !hasPermission) {
        setAuthorized(false)
        setLoading(false)
        return
      }

      setAuthorized(true)
    } catch {
      router.push('/login')
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="flex flex-col items-center gap-4">
          <Loader2 className="w-8 h-8 animate-spin text-primary" />
          <p className="text-muted-foreground">Vérification des droits d'accès...</p>
        </div>
      </div>
    )
  }

  if (!authorized) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="flex flex-col items-center gap-4 text-center max-w-md px-4">
          <div className="w-16 h-16 rounded-full bg-status-critical/10 flex items-center justify-center">
            <ShieldX className="w-8 h-8 text-status-critical" />
          </div>
          <h1 className="text-2xl font-bold text-foreground">Accès Refusé</h1>
          <p className="text-muted-foreground">
            Vous n'avez pas les droits nécessaires pour accéder à cette page.
            {userRole && (
              <span className="block mt-2 text-sm">
                Votre rôle actuel : <strong>{userRole.replace('_', ' ')}</strong>
              </span>
            )}
          </p>
          <button
            onClick={() => router.push('/dashboard')}
            className="mt-4 px-6 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors"
          >
            Retour au Dashboard
          </button>
        </div>
      </div>
    )
  }

  return <>{children}</>
}
