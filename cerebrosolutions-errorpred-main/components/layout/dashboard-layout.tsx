'use client'

import { Sidebar } from './sidebar'
import { Topbar } from './topbar'
import { RouteGuard } from './route-guard'

export function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-background">
      <Sidebar />
      <Topbar />
      <main className="md:ml-64 mt-16 p-6">
        <RouteGuard>
          {children}
        </RouteGuard>
      </main>
    </div>
  )
}
