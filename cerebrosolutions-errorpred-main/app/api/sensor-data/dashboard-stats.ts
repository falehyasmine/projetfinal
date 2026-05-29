import { createProxy } from '@/lib/api-proxy'

const sensorsStatsProxy = createProxy('sensors/dashboard-stats')

export const GET = sensorsStatsProxy
