import { createProxy } from '@/lib/api-proxy'

const alertsProxy = createProxy('alerts')

export const GET = alertsProxy
export const POST = alertsProxy
