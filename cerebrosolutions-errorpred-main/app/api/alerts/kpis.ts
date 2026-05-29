import { createProxy } from '@/lib/api-proxy'

const kpisProxy = createProxy('alerts/kpis')

export const GET = kpisProxy
