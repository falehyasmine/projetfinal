
'use client'

import { Sun, Moon, LogOut, Settings, ChevronDown } from 'lucide-react'
import { useTheme } from 'next-themes'
import { useEffect, useState } from 'react'
import { useAuth } from '@/hooks/useAuth'
import { useRouter } from 'next/navigation'
import { NotificationDropdown } from './notification-dropdown'

export function Topbar() {
  const { theme, setTheme } = useTheme()
  const { user, logout } = useAuth()
  const router = useRouter()
  const [mounted, setMounted] = useState(false)
  const [dropdownOpen, setDropdownOpen] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as HTMLElement
      if (!target.closest('.relative')) {
        setDropdownOpen(false)
      }
    }

    if (dropdownOpen) {
      document.addEventListener('click', handleClickOutside)
    }

    return () => {
      document.removeEventListener('click', handleClickOutside)
    }
  }, [dropdownOpen])

  if (!mounted) return null

  const initiales = user
    ? `${user.prenom?.charAt(0) ?? ''}${user.nom?.charAt(0) ?? ''}`
    : '?'

  const roleLabel =
    user?.role === 'SUPER_ADMIN' ? 'Super Admin'  :
    user?.role === 'ADMIN'       ? 'Admin'         :
    user?.role === 'SUPERVISEUR' ? 'Superviseur'   :
    user?.role === 'TECHNICIEN'  ? 'Technicien'    :
    user?.role === 'OPERATEUR'   ? 'Opérateur'     : ''

  return (
    <header className="fixed top-0 right-0 left-0 md:left-64 h-16 bg-card border-b border-border flex items-center justify-between px-6 z-40">
      {/* System Status */}
      <div className="flex items-center gap-2">
        <div className="hidden sm:flex items-center gap-2 px-3 py-1 rounded-full bg-status-ok/10 border border-status-ok/20">
          <div className="w-2 h-2 rounded-full bg-status-ok animate-pulse" />
          <span className="text-xs font-medium text-status-ok">All Systems Operational</span>
        </div>
      </div>

      {/* Right Section */}
      <div className="flex items-center gap-4">
        {/* Theme Toggle */}
        <button
          onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
          className="p-2 hover:bg-muted rounded-lg transition-colors"
        >
          {theme === 'dark' ? (
            <Sun size={20} className="text-foreground" />
          ) : (
            <Moon size={20} className="text-foreground" />
          )}
        </button>

        {/* User Profile with Dropdown */}
        <div className="relative">
          <button 
            onClick={() => setDropdownOpen(!dropdownOpen)}
            className="flex items-center gap-2 px-3 py-2 hover:bg-muted rounded-lg transition-colors"
          >
            <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-primary-foreground text-sm font-bold uppercase">
              {initiales}
            </div>
            <div className="hidden sm:block text-right">
              <p className="text-sm font-medium text-foreground">
                {user ? `${user.prenom} ${user.nom}` : '...'}
              </p>
              <p className="text-xs text-muted-foreground">
                {roleLabel}
              </p>
            </div>
            <ChevronDown size={16} className={`text-muted-foreground transition-transform ${dropdownOpen ? 'rotate-180' : ''}`} />
          </button>

          {/* Dropdown Menu */}
          {dropdownOpen && (
            <div className="absolute right-0 mt-2 w-48 bg-card border border-border rounded-lg shadow-lg py-1 z-50">
              <button
                onClick={() => {
                  setDropdownOpen(false)
                  router.push('/dashboard/settings')
                }}
                className="w-full flex items-center gap-3 px-4 py-2 text-sm text-foreground hover:bg-muted transition-colors"
              >
                <Settings size={16} />
                <span>Settings</span>
              </button>
              <button
                onClick={() => {
                  setDropdownOpen(false)
                  logout()
                }}
                className="w-full flex items-center gap-3 px-4 py-2 text-sm text-status-critical hover:bg-muted transition-colors"
              >
                <LogOut size={16} />
                <span>Logout</span>
              </button>
            </div>
          )}
        </div>

        {/* Notifications */}
        <NotificationDropdown />
      </div>
    </header>
  )
}