'use client'

import { Building2, MapPin, Users, Activity, Plus, MoreVertical, TrendingUp } from 'lucide-react'

interface Factory {
  id: string
  name: string
  location: string
  machines: number
  staff: number
  efficiency: number
  status: 'operational' | 'maintenance' | 'inactive'
}

const factories: Factory[] = [
  {
    id: 'F001',
    name: 'Main Factory - Plant A',
    location: 'Detroit, MI',
    machines: 6,
    staff: 24,
    efficiency: 95.2,
    status: 'operational',
  },
  {
    id: 'F002',
    name: 'Regional Hub - Plant B',
    location: 'Chicago, IL',
    machines: 8,
    staff: 32,
    efficiency: 92.8,
    status: 'operational',
  },
  {
    id: 'F003',
    name: 'Distribution Center - Plant C',
    location: 'Los Angeles, CA',
    machines: 4,
    staff: 16,
    efficiency: 89.5,
    status: 'maintenance',
  },
  {
    id: 'F004',
    name: 'Processing Facility - Plant D',
    location: 'Houston, TX',
    machines: 10,
    staff: 40,
    efficiency: 91.3,
    status: 'operational',
  },
]

export default function FactoriesPage() {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'operational':
        return 'bg-status-ok/10 border-status-ok/20 text-status-ok'
      case 'maintenance':
        return 'bg-status-warning/10 border-status-warning/20 text-status-warning'
      case 'inactive':
        return 'bg-status-critical/10 border-status-critical/20 text-status-critical'
    }
  }

  const operationalCount = factories.filter((f) => f.status === 'operational').length
  const avgEfficiency = (factories.reduce((sum, f) => sum + f.efficiency, 0) / factories.length).toFixed(1)
  const totalStaff = factories.reduce((sum, f) => sum + f.staff, 0)
  const totalMachines = factories.reduce((sum, f) => sum + f.machines, 0)

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Multi-Factory Management</h1>
          <p className="text-muted-foreground mt-1">Monitor and manage all production facilities</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors">
          <Plus size={18} />
          <span>Add Factory</span>
        </button>
      </div>

      {/* Network Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-card border border-border rounded-lg p-6">
          <div className="flex items-center justify-between mb-3">
            <p className="text-sm text-muted-foreground">Total Factories</p>
            <Building2 size={18} className="text-primary" />
          </div>
          <p className="text-3xl font-bold text-foreground">{factories.length}</p>
          <p className="text-xs text-status-ok mt-2">All locations tracked</p>
        </div>

        <div className="bg-card border border-border rounded-lg p-6">
          <div className="flex items-center justify-between mb-3">
            <p className="text-sm text-muted-foreground">Operational</p>
            <Activity size={18} className="text-status-ok" />
          </div>
          <p className="text-3xl font-bold text-foreground">{operationalCount}</p>
          <p className="text-xs text-status-ok mt-2">Running smoothly</p>
        </div>

        <div className="bg-card border border-border rounded-lg p-6">
          <div className="flex items-center justify-between mb-3">
            <p className="text-sm text-muted-foreground">Avg. Efficiency</p>
            <TrendingUp size={18} className="text-status-ok" />
          </div>
          <p className="text-3xl font-bold text-foreground">{avgEfficiency}%</p>
          <p className="text-xs text-status-ok mt-2">Network average</p>
        </div>

        <div className="bg-card border border-border rounded-lg p-6">
          <div className="flex items-center justify-between mb-3">
            <p className="text-sm text-muted-foreground">Total Staff</p>
            <Users size={18} className="text-foreground" />
          </div>
          <p className="text-3xl font-bold text-foreground">{totalStaff}</p>
          <p className="text-xs text-muted-foreground mt-2">{totalMachines} machines managed</p>
        </div>
      </div>

      {/* Factories Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {factories.map((factory) => (
          <div key={factory.id} className="bg-card border border-border rounded-lg p-6">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-start gap-3 flex-1">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                  <Building2 size={20} className="text-primary" />
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-bold text-foreground">{factory.name}</h3>
                  <p className="text-sm text-muted-foreground flex items-center gap-1 mt-1">
                    <MapPin size={14} />
                    {factory.location}
                  </p>
                </div>
              </div>
              <button className="p-2 hover:bg-muted rounded-lg transition-colors">
                <MoreVertical size={18} className="text-muted-foreground" />
              </button>
            </div>

            {/* Status Badge */}
            <div className="mb-4">
              <span className={`text-xs px-3 py-1 rounded-full font-semibold border ${getStatusColor(factory.status)} capitalize`}>
                {factory.status}
              </span>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-3 mb-4">
              <div className="bg-muted rounded-lg p-3 text-center">
                <p className="text-xs text-muted-foreground mb-1">Machines</p>
                <p className="text-xl font-bold text-foreground">{factory.machines}</p>
              </div>
              <div className="bg-muted rounded-lg p-3 text-center">
                <p className="text-xs text-muted-foreground mb-1">Staff</p>
                <p className="text-xl font-bold text-foreground">{factory.staff}</p>
              </div>
              <div className="bg-muted rounded-lg p-3 text-center">
                <p className="text-xs text-muted-foreground mb-1">Efficiency</p>
                <p className="text-xl font-bold text-status-ok">{factory.efficiency}%</p>
              </div>
            </div>

            <button className="w-full px-4 py-2 border border-border text-foreground rounded-lg text-sm font-medium hover:bg-muted transition-colors">
              View Details
            </button>
          </div>
        ))}
      </div>

      {/* Network Performance */}
      <div className="bg-card border border-border rounded-lg p-6">
        <h2 className="text-lg font-bold text-foreground mb-4">Network Performance</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div>
            <p className="text-sm text-muted-foreground mb-3">Machines Distribution</p>
            <div className="space-y-2">
              {factories.map((factory) => (
                <div key={factory.id} className="flex items-center justify-between">
                  <span className="text-xs text-muted-foreground">{factory.name}</span>
                  <div className="flex items-center gap-2">
                    <div className="w-20 h-2 bg-muted rounded-full overflow-hidden">
                      <div
                        className="h-full bg-primary"
                        style={{ width: `${(factory.machines / totalMachines) * 100}%` }}
                      />
                    </div>
                    <span className="text-xs font-semibold text-foreground w-6">{factory.machines}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div>
            <p className="text-sm text-muted-foreground mb-3">Efficiency by Location</p>
            <div className="space-y-2">
              {factories.map((factory) => (
                <div key={factory.id} className="flex items-center justify-between">
                  <span className="text-xs text-muted-foreground">{factory.name}</span>
                  <span className="text-xs font-semibold text-foreground">{factory.efficiency}%</span>
                </div>
              ))}
            </div>
          </div>

          <div>
            <p className="text-sm text-muted-foreground mb-3">Status Overview</p>
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs text-muted-foreground">Operational</span>
                <span className="text-xs font-semibold text-status-ok">{operationalCount}/{factories.length}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-xs text-muted-foreground">Maintenance</span>
                <span className="text-xs font-semibold text-status-warning">
                  {factories.filter((f) => f.status === 'maintenance').length}/{factories.length}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-xs text-muted-foreground">Inactive</span>
                <span className="text-xs font-semibold text-status-critical">
                  {factories.filter((f) => f.status === 'inactive').length}/{factories.length}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
