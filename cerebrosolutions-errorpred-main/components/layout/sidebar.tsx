'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
  LayoutDashboard,
  Activity,
  AlertCircle,
  Wrench,
  Settings,
  BarChart3,
  FileText,
  Users,
  Building2,
  MessageSquare,
  Menu,
  X,
  Brain,
  HardHat,
  Cog,
  AlertTriangle,
} from 'lucide-react'
import { useState, useEffect } from 'react'
import { canAccessRoute, type Role } from '@/lib/permissions'

interface MenuItem {
  label: string
  href: string
  icon: React.ComponentType<{ size?: number }>
}

const allMenuItems: MenuItem[] = [
  { label: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
  { label: 'Real Time Monitoring', href: '/dashboard/real_time_monitoring', icon: Activity },
  { label: 'Alerts', href: '/dashboard/alerts', icon: AlertCircle },
  { label: 'Technician', href: '/dashboard/technician', icon: HardHat },
  { label: 'Interventions', href: '/dashboard/interventions', icon: Wrench },
  { label: 'Machines', href: '/dashboard/machines', icon: Settings },
  { label: 'Analytics', href: '/dashboard/analytics', icon: BarChart3 },
  { label: 'Reports', href: '/dashboard/reports', icon: FileText },
  { label: 'Users', href: '/dashboard/users', icon: Users },
  { label: 'Production Lines', href: '/dashboard/production-lines', icon: Building2 },
  { label: 'Failure Codes', href: '/dashboard/failure-codes', icon: AlertTriangle },
  { label: 'Intelligent Control', href: '/dashboard/intelligent-control', icon: Brain },
  { label: 'Assistant', href: '/dashboard/assistant', icon: MessageSquare },
  // Only SUPER_ADMIN can see this menu
  { label: 'Escalation Management', href: '/dashboard/escalade-settings', icon: Wrench },
  { label: 'Settings', href: '/dashboard/settings', icon: Cog },
]

export function Sidebar() {
  const pathname = usePathname()
  const [isOpen, setIsOpen] = useState(true)
  const [userRole, setUserRole] = useState<Role | null>(null)
  const [menuItems, setMenuItems] = useState<MenuItem[]>([])

  useEffect(() => {
    // Récupérer le rôle de l'utilisateur
    const cookieUser = document.cookie
      .split('; ')
      .find(c => c.startsWith('sf_user='))
      ?.split('=')[1]

    const stored = cookieUser ?? localStorage.getItem('sf_user')

    if (stored) {
      try {
        const parsed = JSON.parse(decodeURIComponent(stored))
        setUserRole(parsed.role as Role)
      } catch {
        setUserRole(null)
      }
    }
  }, [])

  useEffect(() => {
    if (userRole) {
      let filteredItems = allMenuItems.filter(item => canAccessRoute(userRole, item.href))
      // Only SUPER_ADMIN sees the escalade-settings menu
      if (userRole !== 'SUPER_ADMIN') {
        filteredItems = filteredItems.filter(item => item.href !== '/dashboard/escalade-settings')
      }
      setMenuItems(filteredItems)
    }
  }, [userRole])

  const isActive = (href: string) => pathname === href

  return (
    <>
      {/* Mobile Toggle */}
      <div className="fixed top-0 left-0 z-50 md:hidden">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="p-4 text-sidebar-foreground bg-sidebar hover:bg-sidebar/90"
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Sidebar */}
      <aside
        className={`fixed left-0 top-0 h-screen w-64 bg-sidebar text-sidebar-foreground border-r border-sidebar-border transition-all duration-200 ${
          isOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'
        } md:translate-x-0`}
      >
        {/* Logo Section */}
        <div className="p-6 border-b border-sidebar-border">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-sidebar-primary flex items-center justify-center text-sidebar-primary-foreground font-bold">
              SF
            </div>
            <div className="flex-1">
              <h1 className="text-lg font-bold text-sidebar-foreground">SmartFactory</h1>
              <p className="text-xs text-sidebar-foreground/70">Maintenance Hub</p>
            </div>
          </div>
        </div>

        {/* Menu Items */}
        <nav className="flex-1 overflow-y-auto py-4">
          <ul className="space-y-1 px-3">
            {menuItems.map((item) => {
              const Icon = item.icon
              const active = isActive(item.href)
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                      active
                        ? 'bg-sidebar-primary text-sidebar-primary-foreground font-semibold'
                        : 'text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground'
                    }`}
                  >
                    <Icon size={20} />
                    <span className="text-sm font-medium">{item.label}</span>
                  </Link>
                </li>
              )
            })}
          </ul>
        </nav>

        {/* Footer Section */}
        <div className="p-4 border-t border-sidebar-border">
          <div className="bg-sidebar-accent/20 rounded-lg p-3 mb-3">
            <p className="text-xs font-semibold text-sidebar-foreground mb-1">Status</p>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-status-ok animate-pulse" />
              <span className="text-xs text-sidebar-foreground/70">Système en ligne</span>
            </div>
          </div>
          {userRole && (
            <div className="text-xs text-center text-sidebar-foreground/50">
              Connecté en tant que {userRole.replace('_', ' ')}
            </div>
          )}
        </div>
      </aside>
    </>
  )
}
