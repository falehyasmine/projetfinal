import { createProxy } from '@/lib/api-proxy'

const escalationProxy = createProxy('settings/escalation-delays')

export const GET = escalationProxy
export const PATCH = escalationProxy
