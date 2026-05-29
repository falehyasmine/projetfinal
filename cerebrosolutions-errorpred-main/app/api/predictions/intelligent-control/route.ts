import { createProxy } from '@/lib/api-proxy'

const proxy = createProxy('predictions/intelligent-control')

export const GET = proxy
